import sys
import math

STEP = 0.08
GRID = [(i * STEP, math.exp(-(i * STEP) ** 2 / 2)) for i in range(-110, 111)]
WHOLE = sum(p for _, p in GRID)
HALF = [(z, 2 * p / WHOLE if z > 0 else p / WHOLE) for z, p in GRID if z >= 0]


def means(q):
    root = math.sqrt(q)
    first = second = 0.0
    for z, p in HALF:
        s = math.tanh(root * z) ** 2
        first += p * s
        second += p * (1 - s) ** 2
    return first, second


def slope(b, w):
    low, high = 0.0, w + b
    for _ in range(52):
        q = (low + high) / 2
        if w * means(q)[0] + b > q:
            low = q
        else:
            high = q
    return w * means((low + high) / 2)[1]


def find_edge(b, w):
    edges, rates = [], []
    for bias, weight in zip(b, w):
        if bias == 0:
            edges.append(1.0)
        else:
            low, high = 0.5, 12.0
            for _ in range(45):
                mid = (low + high) / 2
                if slope(bias, mid) < 1:
                    low = mid
                else:
                    high = mid
            edges.append((low + high) / 2)
        rates.append(math.log(slope(bias, weight)))
    return edges, rates


def main():
    data = [float(v) for v in sys.stdin.read().split()]
    edges, rates = find_edge(data[1::2], data[2::2])
    for e, r in zip(edges, rates):
        print("%.9f %.9f" % (e, r))


main()

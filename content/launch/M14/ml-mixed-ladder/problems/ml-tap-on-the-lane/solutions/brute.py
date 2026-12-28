import sys


def tap_spot(b, w, a, c):
    def cost(x):
        return sum(q * abs(x - p) for p, q in zip(b, w)) + c * (x - a) ** 2 / 2

    places = list(b)
    for cut in [-1] + sorted(set(b)):
        pull = sum(q if p <= cut else -q for p, q in zip(b, w))
        places.append(a - pull / c)
    return min((cost(x), x) for x in places)[::-1]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, a, c = int(data[at]), float(data[at + 1]), float(data[at + 2])
        at += 3
        b = [float(v) for v in data[at:at + n]]
        at += n
        w = [float(v) for v in data[at:at + n]]
        at += n
        print("%.6f %.6f" % tap_spot(b, w, a, c))


main()

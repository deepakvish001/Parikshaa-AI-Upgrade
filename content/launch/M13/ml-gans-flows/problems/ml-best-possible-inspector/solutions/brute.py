import sys
import math


def one_workshop(real, fake):
    a, b = sum(real), sum(fake)
    beliefs, value, j = [], 0.0, 0.0
    for x, y in zip(real, fake):
        p, q = x / a, y / b
        d = 0.5 if x == 0 and y == 0 else p / (p + q)
        beliefs.append(d)
        middle = (p + q) / 2
        if x > 0:
            value += p * math.log(d)
            j += 0.5 * p * math.log(p / middle)
        if y > 0:
            value += q * math.log(q / (p + q))
            j += 0.5 * q * math.log(q / middle)
    return beliefs, value, math.sqrt(max(j, 0.0))


def show(values):
    return " ".join("%.6f" % (round(v, 6) + 0.0) for v in values)


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        w, k = data[at], data[at + 1]
        at += 2
        rows = [data[at + i * k:at + (i + 1) * k] for i in range(2 * w)]
        at += 2 * w * k
        for i in range(w):
            beliefs, value, distance = one_workshop(rows[i], rows[w + i])
            print(show(beliefs))
            print(show([value, distance]))


main()

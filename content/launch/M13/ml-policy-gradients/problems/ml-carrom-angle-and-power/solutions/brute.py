import sys
import math


def one(u, m, r, h, low, high):
    inside = low <= r <= high
    s = math.exp(low if r < low else high if r > high else r)
    # x = h * (1 - q) / (1 + q) for u >= 0 with q = exp(-2u): dx/du = h * 4q / (1 + q)^2
    size = abs(u)
    log_slope = math.log(h) + math.log(4) - 2 * size - 2 * math.log(1 + math.exp(-2 * size))
    gap = u - m
    value = -gap * gap / (2 * s * s) - math.log(s * math.sqrt(2 * math.pi)) - log_slope
    return value, gap / (s * s), (gap * gap / (s * s) - 1 if inside else 0.0)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, low, high = int(data[at]), int(data[at + 1]), float(data[at + 2]), float(data[at + 3])
        at += 4
        half = [float(x) for x in data[at:at + d]]
        at += d
        for _ in range(n):
            row = [float(x) for x in data[at:at + 3 * d]]
            at += 3 * d
            got = [one(row[j], row[d + j], row[2 * d + j], half[j], low, high) for j in range(d)]
            out = [sum(g[0] for g in got)] + [g[1] for g in got] + [g[2] for g in got]
            print(" ".join("%.8f" % x for x in out))


main()

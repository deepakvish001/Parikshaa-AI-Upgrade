import sys
import math


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, P, base = [int(x) for x in data[at:at + 4]]
        at += 4
        for _ in range(n):
            x = [float(v) for v in data[at:at + d]]
            y = [float(v) for v in data[at + d:at + 2 * d]]
            at += 2 * d
            seat, best = 0, None
            for p in range(P):
                miss = 0.0
                for j in range(0, d, 2):
                    angle = p / base ** (j / d)
                    c, s = math.cos(angle), math.sin(angle)
                    miss += (x[j] * c - x[j + 1] * s - y[j]) ** 2 + (x[j] * s + x[j + 1] * c - y[j + 1]) ** 2
                if best is None or miss < best - 1e-6:
                    seat, best = p, miss
            print("%d %.6f" % (seat, best))


main()

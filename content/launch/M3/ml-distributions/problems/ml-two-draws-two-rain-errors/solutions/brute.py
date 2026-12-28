import sys
import cmath
import math


def rain_errors(u, v, mean, sd, n):
    out = []
    for a, b in zip(u, v):
        lo, hi = 0.0, 8.0
        for _ in range(100):
            mid = (lo + hi) / 2
            if -math.expm1(-mid * mid / 2) < a:
                lo = mid
            else:
                hi = mid
        point = lo * cmath.exp(2j * cmath.pi * b)
        out.append(mean + sd * point.real)
        out.append(mean + sd * point.imag)
    return out[:n]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, mean, sd = int(data[at]), float(data[at + 1]), float(data[at + 2])
        at += 3
        pairs = (n + 1) // 2
        u = [float(x) for x in data[at:at + pairs]]
        at += pairs
        v = [float(x) for x in data[at:at + pairs]]
        at += pairs
        print(" ".join("%.9f" % x for x in rain_errors(u, v, mean, sd, n)))


main()

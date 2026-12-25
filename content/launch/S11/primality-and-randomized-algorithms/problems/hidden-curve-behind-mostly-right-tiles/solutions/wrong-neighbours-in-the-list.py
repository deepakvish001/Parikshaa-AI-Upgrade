import sys
import random

P = 1000000007


def through(first, second, third):
    (x1, y1), (x2, y2), (x3, y3) = first, second, third
    s1 = (y2 - y1) * pow(x2 - x1, P - 2, P) % P
    s2 = (y3 - y2) * pow(x3 - x2, P - 2, P) % P
    a = (s2 - s1) * pow(x3 - x1, P - 2, P) % P
    b = (s1 - a * (x1 + x2)) % P
    c = (y1 - x1 * (b + a * x1)) % P
    return a, b, c


def find_rule(points):
    # points is a list of (x, y). Return (a, b, c).
    n = len(points)
    a = b = c = 0
    for start in range(n - 2):
        a, b, c = through(*points[start:start + 3])
        fits = 0
        for x, y in points:
            fits += (a * x * x + b * x + c - y) % P == 0  # viz: test
        if fits >= n // 2 + 2:
            return a, b, c
    return a, b, c


def main():
    data = list(map(int, sys.stdin.read().split()))
    points = [(data[2 * i + 1], data[2 * i + 2]) for i in range(data[0])]
    print(*find_rule(points))


main()

import sys
from fractions import Fraction
from math import gcd


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, radius = data[0], data[1]
    lines = []
    for i in range(n):
        x1, y1, x2, y2 = data[2 + 4 * i:6 + 4 * i]
        a, b = y2 - y1, x1 - x2
        c = a * x1 + b * y1
        g = gcd(gcd(a, b), c)
        a, b, c = a // g, b // g, c // g
        if a < 0 or (a == 0 and b < 0):
            a, b, c = -a, -b, -c
        if c * c < radius * radius * (a * a + b * b) and (a, b, c) not in lines:
            lines.append((a, b, c))
    points = {}
    for i, (a, b, c) in enumerate(lines):
        for j in range(i):
            d, e, f = lines[j]
            det = a * e - d * b
            if det == 0:
                continue
            x = Fraction(c * e - f * b, det)
            y = Fraction(a * f - d * c, det)
            if x * x + y * y < radius * radius:
                points.setdefault((x, y), set()).update((i, j))
    print(1 + len(lines) + sum(len(s) - 1 for s in points.values()))


main()

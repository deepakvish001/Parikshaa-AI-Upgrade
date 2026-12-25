import sys
from fractions import Fraction


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, ox, oy, sx, sy = d[:5]
    keys = []
    for i in range(n):
        dx, dy = d[5 + 2 * i] - ox, d[6 + 2 * i] - oy
        a = sx * dx + sy * dy
        b = dx * sy - dy * sx
        p = Fraction(a, abs(a) + abs(b))
        keys.append((1 - p if b >= 0 else 3 + p, dx * dx + dy * dy, i + 1))
    print(*[k[2] for k in sorted(keys)])


main()

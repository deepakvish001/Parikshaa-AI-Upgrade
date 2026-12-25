import sys
from fractions import Fraction


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    f = [tuple(int(v) for v in data[1 + 4 * i:5 + 4 * i]) for i in range(n)]
    cuts = sorted({s[0] for s in f} | {s[2] for s in f})
    seen = [0] * n
    for a, b in zip(cuts, cuts[1:]):
        mid = Fraction(a + b, 2)
        best = None
        for i, (x1, y1, x2, y2) in enumerate(f):
            if x1 <= a and b <= x2:
                y = y1 + (y2 - y1) * (mid - x1) / (x2 - x1)
                if best is None or y > best[0]:
                    best = (y, i)
        if best is not None:
            seen[best[1]] += b - a
    print(*seen)


main()

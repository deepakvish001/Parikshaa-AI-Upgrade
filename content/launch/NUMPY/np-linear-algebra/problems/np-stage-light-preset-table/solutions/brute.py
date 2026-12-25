import sys
from fractions import Fraction


def main():
    it = iter(map(int, sys.stdin.read().split()))
    for _ in range(next(it)):
        n = next(it)
        m = [[Fraction(next(it)) for _ in range(n)] for _ in range(n)]
        r, det = 0, Fraction(1)
        for c in range(n):
            p = next((i for i in range(r, n) if m[i][c] != 0), None)
            if p is None:
                continue
            if p != r:
                m[r], m[p] = m[p], m[r]
                det = -det
            det *= m[r][c]
            for i in range(r + 1, n):
                f = m[i][c] / m[r][c]
                m[i] = [x - f * y for x, y in zip(m[i], m[r])]
            r += 1
        print(r, int(det) if r == n else 0)


main()

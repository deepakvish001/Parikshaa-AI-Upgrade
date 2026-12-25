import sys
from fractions import Fraction


def main():
    it = iter(map(int, sys.stdin.read().split()))
    for _ in range(next(it)):
        n, k = next(it), next(it)
        a = [[next(it) for _ in range(n)] for _ in range(n)]
        for _ in range(k):
            b = [next(it) for _ in range(n)]
            m = [[Fraction(v) for v in a[i]] + [Fraction(b[i])] for i in range(n)]
            for c in range(n):
                p = next(r for r in range(c, n) if m[r][c] != 0)
                m[c], m[p] = m[p], m[c]
                for r in range(n):
                    if r != c and m[r][c] != 0:
                        f = m[r][c] / m[c][c]
                        m[r] = [x - f * y for x, y in zip(m[r], m[c])]
            print(" ".join("%.8f" % float(m[i][n] / m[i][i]) for i in range(n)))


main()

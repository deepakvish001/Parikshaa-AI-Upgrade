import sys
from fractions import Fraction


def ring_levels(rows):
    n = len(rows)
    M = []
    for i, r in enumerate(rows):
        line = [Fraction(0)] * n
        line[(i - 1) % n] += r[0]
        line[i] += r[1]
        line[(i + 1) % n] += r[2]
        M.append(line + [Fraction(v) for v in r[3:]])
    for c in range(n):
        M[c] = [v / M[c][c] for v in M[c]]
        for i in range(n):
            f = M[i][c]
            if i != c and f != 0:
                M[i] = [v - f * w for v, w in zip(M[i], M[c])]
    return [r[n:] for r in M]


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        n, k = data[at], data[at + 1]
        at += 2
        rows = [data[at + i * (k + 3):at + (i + 1) * (k + 3)] for i in range(n)]
        at += n * (k + 3)
        for r in ring_levels(rows):
            print(" ".join("%.6f" % float(v) for v in r))


main()

import sys
from fractions import Fraction


def hours(A, b):
    n = len(A)
    M = [[Fraction(v) for v in A[i]] + [Fraction(b[i])] for i in range(n)]
    for c in range(n):
        p = c
        while M[p][c] == 0:
            p += 1
        M[c], M[p] = M[p], M[c]
        M[c] = [v / M[c][c] for v in M[c]]
        for i in range(n):
            if i != c and M[i][c] != 0:
                f = M[i][c]
                M[i] = [v - f * w for v, w in zip(M[i], M[c])]
    return [row[n] for row in M]


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        n, k, m = data[at:at + 3]
        at += 3
        A = [data[at + i * n:at + i * n + n] for i in range(n)]
        at += n * n
        c = data[at:at + n]
        at += n
        for _ in range(k):
            b = [0] * n
            for _ in range(m):
                b[data[at]] += data[at + 1]
                at += 2
            x = hours(A, b)
            print("%.6f" % float(sum(p * q for p, q in zip(c, x))))


main()

import sys
from fractions import Fraction


def root_and_mix(S, b):
    n = len(S)
    small = Fraction(max(abs(v) for row in S for v in row), 10 ** 9)
    M = [[Fraction(v) for v in S[i]] + [Fraction(b[i])] for i in range(n)]
    L = [[0.0] * n for _ in range(n)]
    for k in range(n):
        if M[k][k] <= small:
            return None, k
        for i in range(k, n):
            L[i][k] = float(M[i][k]) / float(M[k][k]) ** 0.5
        for i in range(k + 1, n):
            f = M[i][k] / M[k][k]
            M[i] = [v - f * w for v, w in zip(M[i], M[k])]
    for k in range(n - 1, -1, -1):
        M[k][n] /= M[k][k]
        for i in range(k):
            M[i][n] -= M[i][k] * M[k][n]
    return L, [float(row[n]) for row in M]


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        n = data[at]
        at += 1
        S = [data[at + i * n:at + i * n + n] for i in range(n)]
        at += n * n
        b = data[at:at + n]
        at += n
        L, w = root_and_mix(S, b)
        if L is None:
            print("stuck", w)
        else:
            print("root")
            for row in L + [w]:
                print(" ".join("%.6f" % v for v in row))


main()

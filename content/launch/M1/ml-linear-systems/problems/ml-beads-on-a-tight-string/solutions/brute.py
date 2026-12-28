import sys
from fractions import Fraction


def bead_sinks(pull, pad, weight):
    n = len(pad)
    M = [[Fraction(0)] * (n + 1) for _ in range(n)]
    for i in range(n):
        M[i][i] += pull[i] + pull[i + 1] + pad[i]
        if i > 0:
            M[i][i - 1] -= pull[i]
        if i < n - 1:
            M[i][i + 1] -= pull[i + 1]
        M[i][n] += weight[i]
    for c in range(n):
        M[c] = [v / M[c][c] for v in M[c]]
        for i in range(n):
            if i != c:
                f = M[i][c]
                M[i] = [v - f * w for v, w in zip(M[i], M[c])]
    return [float(row[n]) for row in M]


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        n = data[at]
        at += 1
        pull = data[at:at + n + 1]
        at += n + 1
        pad = data[at:at + n]
        at += n
        weight = data[at:at + n]
        at += n
        print(" ".join("%.6f" % v for v in bead_sinks(pull, pad, weight)))


main()

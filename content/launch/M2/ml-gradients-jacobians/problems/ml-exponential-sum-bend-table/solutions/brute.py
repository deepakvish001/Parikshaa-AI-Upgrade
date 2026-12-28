import sys
import math


def bend_table(A, w, x):
    d = len(x)
    H = []
    for i in range(d):
        row = []
        for j in range(d):
            total = 0.0
            for k in range(len(w)):
                power = sum(A[k][c] * x[c] for c in range(d))
                total += w[k] * math.exp(power) * A[k][i] * A[k][j]
            row.append(total)
        H.append(row)
    return H


def main():
    lines = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(lines[0])):
        n, d = map(int, lines[at].split())
        w = [float(v) for v in lines[at + 1].split()]
        x = [float(v) for v in lines[at + 2].split()]
        A = [[float(v) for v in lines[at + 3 + k].split()] for k in range(n)]
        at += 3 + n
        for row in bend_table(A, w, x):
            print(" ".join("%.6f" % (v + 0.0) for v in row))


main()

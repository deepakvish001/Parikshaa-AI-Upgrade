import sys
import math
from fractions import Fraction


def dot(a, b):
    return sum(p * q for p, q in zip(a, b))


def best_mix(cols, y):
    n = len(cols)
    square, share = [], [[Fraction(0)] * n for _ in range(n)]
    for j in range(n):
        w = cols[j]
        for i in range(j):
            f = dot(square[i], cols[j]) / dot(square[i], square[i])
            share[i][j] = f
            w = [a - f * b for a, b in zip(w, square[i])]
        square.append(w)
    x = [Fraction(0)] * n
    for i in range(n - 1, -1, -1):
        x[i] = dot(square[i], y) / dot(square[i], square[i]) - sum(share[i][j] * x[j] for j in range(i + 1, n))
    rest = [v - sum(c[i] * w for c, w in zip(cols, x)) for i, v in enumerate(y)]
    return x, [math.sqrt(dot(w, w)) for w in square], math.sqrt(dot(rest, rest))


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        m, n = int(data[at]), int(data[at + 1])
        at += 2
        rows = []
        for _ in range(m):
            rows.append([Fraction(v) for v in data[at:at + n + 1]])
            at += n + 1
        cols = [list(c) for c in zip(*rows)]
        x, fresh, left = best_mix(cols[:n], cols[n])
        print(" ".join("%.6f" % float(v) for v in x))
        print(" ".join("%.6f" % v for v in fresh))
        print("%.6f" % left)


main()

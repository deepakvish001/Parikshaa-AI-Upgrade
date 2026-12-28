import sys
from fractions import Fraction


def squared_gap(A, v, mu):
    total = 0
    for row, own in zip(A, v):
        copy = 0
        for a, b in zip(row, v):
            copy += a * b
        total += (copy - mu * own) ** 2
    return total


def best_number(A, v):
    if not any(v):
        return 0.0, 0.0
    left, mid, right = (squared_gap(A, v, mu) for mu in (-1, 0, 1))
    bend = Fraction(left + right - 2 * mid, 2)
    slope = Fraction(right - left, 2)
    mu = -slope / (2 * bend)
    return float(mu), math.sqrt(squared_gap(A, v, mu))


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        n, m = data[at], data[at + 1]
        at += 2
        A = [data[at + i * n:at + i * n + n] for i in range(n)]
        at += n * n
        for _ in range(m):
            print("%.6f %.6f" % best_number(A, data[at:at + n]))
            at += n


import math

main()

import sys
from fractions import Fraction


def one_tune(U, goal):
    left = list(goal)
    turns = [Fraction(0)] * len(left)
    for j in range(len(left) - 1, -1, -1):
        turns[j] = left[j] / U[j][j]
        for i in range(j):
            left[i] -= U[i][j] * turns[j]
    return turns


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, k = int(data[at]), int(data[at + 1])
        at += 2
        U = [[Fraction(x) for x in data[at + i * n:at + i * n + n]] for i in range(n)]
        at += n * n
        B = [[Fraction(x) for x in data[at + i * k:at + i * k + k]] for i in range(n)]
        at += n * k
        tunes = [one_tune(U, [B[i][c] for i in range(n)]) for c in range(k)]
        for i in range(n):
            print(" ".join("%.6f" % float(tunes[c][i]) for c in range(k)))


main()

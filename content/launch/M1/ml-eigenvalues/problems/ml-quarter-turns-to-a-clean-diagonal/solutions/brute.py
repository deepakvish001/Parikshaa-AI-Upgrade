import sys
import math


def times(P, Q):
    n = len(P)
    return [[sum(P[i][k] * Q[k][j] for k in range(n)) for j in range(n)] for i in range(n)]


def clean_by_turns(S, sweeps):
    n = len(S)
    energies = []
    for _ in range(sweeps):
        for p in range(n):
            for q in range(p + 1, n):
                a, b, d = S[p][p], S[p][q], S[q][q]
                big = (a + d) / 2 + math.sqrt(((a - d) / 2) ** 2 + b * b)
                # two ways to write the same direction; the longer one is the safe one
                x, y = max([(b, big - a), (big - d, b)], key=lambda v: abs(v[0]) + abs(v[1]))
                size = math.sqrt(x * x + y * y)
                if size > 0:
                    x, y = x / size, y / size
                    R = [[1.0 if i == j else 0.0 for j in range(n)] for i in range(n)]
                    R[p][p], R[p][q], R[q][p], R[q][q] = x, -y, y, x
                    S = times(times([list(c) for c in zip(*R)], S), R)
                energies.append(sum(S[i][j] ** 2 for i in range(n) for j in range(n) if i != j))
    return energies, [S[i][i] for i in range(n)]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, sweeps = int(data[at]), int(data[at + 1])
        at += 2
        S = []
        for _ in range(n):
            S.append([float(v) for v in data[at:at + n]])
            at += n
        for row in clean_by_turns(S, sweeps):
            print(" ".join("%.9f" % (round(v, 9) + 0.0) for v in row))


main()

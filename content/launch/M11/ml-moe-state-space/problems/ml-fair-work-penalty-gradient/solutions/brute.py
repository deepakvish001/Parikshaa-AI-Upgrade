import sys
import math


def chances(row):
    out = []
    for own in row:
        below = 0.0
        for other in row:
            gap = other - own
            below += math.exp(gap) if gap < 700 else math.inf
        out.append(1.0 / below)
    return out


def main():
    data = iter(sys.stdin.read().split())
    for _ in range(int(next(data))):
        n, E, weight = int(next(data)), int(next(data)), float(next(data))
        real = [int(next(data)) for _ in range(n)]
        S = [[float(next(data)) for _ in range(E)] for _ in range(n)]
        N = sum(real)
        P = [chances(row) for row in S]
        votes = [0] * E
        for row, r in zip(S, real):
            if r:
                votes[row.index(max(row))] += 1
        loss = 0.0
        for i in range(n):
            if real[i]:
                for e in range(E):
                    loss += weight * E * votes[e] / N * P[i][e] / N
        print("%.9f" % loss)
        for i in range(n):
            slopes = []
            for e in range(E):
                g = 0.0
                if real[i]:
                    for j in range(E):
                        # how chance j of this row moves with score e
                        move = P[i][j] * (1 - P[i][j]) if j == e else -P[i][j] * P[i][e]
                        g += weight * E * votes[j] / N / N * move
                slopes.append(g)
            print(" ".join("%.9f" % g for g in slopes))


main()

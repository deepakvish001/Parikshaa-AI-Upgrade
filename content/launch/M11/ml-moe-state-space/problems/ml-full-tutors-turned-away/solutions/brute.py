import sys
import math


def main():
    data = iter(sys.stdin.read().split())

    def table(rows, cols):
        return [[float(next(data)) for _ in range(cols)] for _ in range(rows)]

    for _ in range(int(next(data))):
        n, d, E, k, percent = [int(next(data)) for _ in range(5)]
        X, S, A, H = table(n, d), table(n, E), table(E, d), table(E, d)
        seats = 0
        while seats * 100 * E < percent * n * k:
            seats += 1
        free = [seats] * E
        dropped = [0] * E
        wishes = [sorted(range(E), key=lambda e: (-row[e], e))[:k] for row in S]
        answers = [[0.0] * d for _ in range(n)]
        lucky = [False] * n
        for rank in range(k):
            for i in range(n):
                e = wishes[i][rank]
                if free[e] == 0:
                    dropped[e] += 1
                    continue
                free[e] -= 1
                lucky[i] = True
                below = sum(math.exp(S[i][c] - S[i][wishes[i][0]]) for c in wishes[i])
                w = math.exp(S[i][e] - S[i][wishes[i][0]]) / below
                for j in range(d):
                    answers[i][j] += w * (X[i][j] * A[e][j] + H[e][j])
        alone = [i for i in range(n) if not lucky[i]]
        print(seats, *dropped)
        print(len(alone), *alone)
        for row in answers:
            print(" ".join("%.6f" % v for v in row))


main()

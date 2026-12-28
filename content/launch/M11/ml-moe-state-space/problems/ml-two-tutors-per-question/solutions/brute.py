import sys


def ask_one(x, R, T, k, m):
    d, count = len(x), len(R[0])
    score = [sum(x[j] * R[j][e] for j in range(d)) for e in range(count)]
    chosen = []
    while len(chosen) < k:
        best = None
        for e in range(count):
            if e in chosen:
                continue
            if best is None or score[e] > score[best]:
                best = e
        chosen.append(best)
    answer = [0.0] * m
    for e in chosen:
        below = 0.0
        for c in chosen:
            gap = score[c] - score[e]
            below += math.exp(gap) if gap < 700 else math.inf
        for q in range(m):
            answer[q] += sum(x[j] * T[e][j][q] for j in range(d)) / below
    return chosen, answer


def main():
    data = iter(sys.stdin.read().split())
    for _ in range(int(next(data))):
        n, d, count, m, k = [int(next(data)) for _ in range(5)]
        X = [[float(next(data)) for _ in range(d)] for _ in range(n)]
        R = [[float(next(data)) for _ in range(count)] for _ in range(d)]
        T = [[[float(next(data)) for _ in range(m)] for _ in range(d)] for _ in range(count)]
        for x in X:
            chosen, answer = ask_one(x, R, T, k, m)
            print(" ".join(map(str, chosen)), " ".join("%.6f" % v for v in answer))


import math

main()

import sys
import math


def one_answer(q, K, V):
    scores = []
    for key in K:
        total = 0.0
        for a, b in zip(q, key):
            total += a * b
        scores.append(total)
    weights = []
    for mine in scores:
        below = 0.0
        for other in scores:
            gap = other - mine
            below += math.exp(gap) if gap < 700 else 1e300
        weights.append(1.0 / below)
    mix = [0.0] * len(V[0])
    for w, value in zip(weights, V):
        for j, x in enumerate(value):
            mix[j] += w * x
    return weights, mix


def main():
    data = sys.stdin.read().split()
    at = 1

    def table(rows, cols):
        nonlocal at
        out = []
        for _ in range(rows):
            out.append([float(x) for x in data[at:at + cols]])
            at += cols
        return out

    for _ in range(int(data[0])):
        n, d, m = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        q = table(1, d)[0]
        K = table(n, d)
        V = table(n, m)
        weights, mix = one_answer(q, K, V)
        print(" ".join("%.6f" % x for x in weights))
        print(" ".join("%.6f" % x for x in mix))


main()

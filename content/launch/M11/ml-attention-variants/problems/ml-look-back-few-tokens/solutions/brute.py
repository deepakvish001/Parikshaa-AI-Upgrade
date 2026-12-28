import sys
import math


def look_back(Q, K, V, w):
    out = []
    for i in range(len(Q)):
        seen = [j for j in range(len(Q)) if j <= i and i - j < w]
        scores = [sum(a * b for a, b in zip(Q[i], K[j])) / math.sqrt(len(Q[i])) for j in seen]
        top = max(scores)
        weights = [math.exp(x - top) for x in scores]
        total = sum(weights)
        out.append([sum(a * V[j][c] for a, j in zip(weights, seen)) / total for c in range(len(V[0]))])
    return out


def main():
    data = sys.stdin.read().split()
    at = 1

    def table(rows, cols):
        nonlocal at
        part = [[float(x) for x in data[at + r * cols:at + (r + 1) * cols]] for r in range(rows)]
        at += rows * cols
        return part

    for _ in range(int(data[0])):
        n, d, p, w = (int(x) for x in data[at:at + 4])
        at += 4
        Q = table(n, d)
        K = table(n, d)
        V = table(n, p)
        for row in look_back(Q, K, V, w):
            print(" ".join("%.6f" % v for v in row))


main()

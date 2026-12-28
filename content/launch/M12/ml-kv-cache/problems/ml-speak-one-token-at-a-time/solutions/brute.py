import sys
import math


def full_run(X, Wq, Wk, Wv):
    def times(x, W):
        return [sum(x[a] * W[a][b] for a in range(len(x))) for b in range(len(W[0]))]

    k = len(Wq[0])
    out = []
    for i in range(len(X)):
        q = times(X[i], Wq)
        scores, values = [], []
        for j in range(i + 1):
            key = times(X[j], Wk)
            scores.append(sum(a * b for a, b in zip(q, key)) / math.sqrt(k))
            values.append(times(X[j], Wv))
        top = max(scores)
        weights = [math.exp(s - top) for s in scores]
        total = sum(weights)
        out.append([sum(w * v[b] for w, v in zip(weights, values)) / total for b in range(len(Wv[0]))])
    return out


def main():
    data = sys.stdin.read().split()
    at = 1

    def table(rows, cols):
        nonlocal at
        got = [[float(x) for x in data[at + r * cols:at + (r + 1) * cols]] for r in range(rows)]
        at += rows * cols
        return got

    for _ in range(int(data[0])):
        n, d, k, m, c = (int(x) for x in data[at:at + 5])
        at += 5 + c
        Wq, Wk, Wv = table(d, k), table(d, k), table(d, m)
        for row in full_run(table(n, d), Wq, Wk, Wv):
            print(" ".join("%.6f" % v for v in row))


main()

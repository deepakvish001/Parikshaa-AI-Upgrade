import sys
import math


def full_run(tokens, E, Wq, Wk, Wv):
    d, k, m = len(Wq), len(Wq[0]), len(Wv[0])
    keys, values, out = [], [], []
    for i, token in enumerate(tokens):
        x = list(E[token])
        for u in range(d // 2):
            angle = i / 100 ** (2 * u / d)
            x[2 * u] += math.sin(angle)
            x[2 * u + 1] += math.cos(angle)
        q = [sum(x[a] * Wq[a][b] for a in range(d)) for b in range(k)]
        keys.append([sum(x[a] * Wk[a][b] for a in range(d)) for b in range(k)])
        values.append([sum(x[a] * Wv[a][b] for a in range(d)) for b in range(m)])
        scores = [sum(q[b] * key[b] for b in range(k)) / k ** 0.5 for key in keys]
        top = max(scores)
        weights = [math.exp(s - top) for s in scores]
        total = sum(weights)
        out.append([sum(g * v[b] for g, v in zip(weights, values)) / total for b in range(m)])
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
        n, w, d, k, m, c = (int(x) for x in data[at:at + 6])
        at += 6 + c
        tokens = [int(x) for x in data[at:at + n]]
        at += n
        E, Wq, Wk, Wv = table(w, d), table(d, k), table(d, k), table(d, m)
        for row in full_run(tokens, E, Wq, Wk, Wv):
            print(" ".join("%.6f" % v for v in row))


main()

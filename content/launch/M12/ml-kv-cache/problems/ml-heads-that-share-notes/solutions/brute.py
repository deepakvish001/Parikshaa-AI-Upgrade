import sys
import math


def last_token_heads(X, Wq, Wk, Wv, H, G):
    h = len(Wq[0]) // H
    d = len(Wq)

    def entry(x, W, col):
        return sum(x[a] * W[a][col] for a in range(d))

    share = H // G
    out = []
    for head in range(H):
        owner = 0
        while (owner + 1) * share <= head:
            owner += 1
        q = [entry(X[-1], Wq, head * h + b) for b in range(h)]
        scores = []
        for x in X:
            key = [entry(x, Wk, owner * h + b) for b in range(h)]
            scores.append(sum(u * v for u, v in zip(q, key)) / math.sqrt(h))
        top = max(scores)
        weights = [math.exp(s - top) for s in scores]
        total = sum(weights)
        row = []
        for b in range(h):
            row.append(sum(w * entry(x, Wv, owner * h + b) for w, x in zip(weights, X)) / total)
        out.append(row)
    return out, len(Wk[0]) + len(Wv[0])


def main():
    data = sys.stdin.read().split()
    at = 1

    def table(rows, cols):
        nonlocal at
        got = [[float(x) for x in data[at + r * cols:at + (r + 1) * cols]] for r in range(rows)]
        at += rows * cols
        return got

    for _ in range(int(data[0])):
        n, d, H, G, h = (int(x) for x in data[at:at + 5])
        at += 5
        Wq, Wk, Wv = table(d, H * h), table(d, G * h), table(d, G * h)
        out, kept = last_token_heads(table(n, d), Wq, Wk, Wv, H, G)
        print(kept)
        for row in out:
            print(" ".join("%.6f" % v for v in row))


main()

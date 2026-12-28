import sys
import numpy as np


def chosen_block_attention(Q, K, V, b, g, pairs):
    n, d = Q.shape
    blocks = (n + b - 1) // b
    extra = [[] for _ in range(blocks)]
    for i, j in pairs.tolist():
        extra[i].append(j)
    out = np.empty((n, V.shape[1]))
    full = Q @ K.T / np.sqrt(d)
    mask = np.ones((n, n), dtype=bool)
    hidden = np.where(mask, full, -np.inf)
    for i in range(blocks):
        seen = {i - 1, i, i + 1}
        seen.update(range(g))
        seen.update(extra[i])
        seen = sorted(j for j in seen if 0 <= j < blocks)
        cols = np.concatenate([np.arange(j * b, min(n, (j + 1) * b)) for j in seen])
        rows = slice(i * b, min(n, (i + 1) * b))
        score = Q[rows] @ K[cols].T / np.sqrt(d)
        score -= score.max(axis=1, keepdims=True)
        weight = np.exp(score)
        weight /= weight.sum(axis=1, keepdims=True)
        out[rows] = weight @ V[cols]
    return out


def main():
    data = sys.stdin.read().split()
    at = 1

    def table(rows, cols, kind=np.float64):
        nonlocal at
        out = np.array(data[at:at + rows * cols], dtype=kind).reshape(rows, cols)
        at += rows * cols
        return out

    for _ in range(int(data[0])):
        n, d, m, b, g, p = (int(x) for x in data[at:at + 6])
        at += 6
        Q, K, V = table(n, d), table(n, d), table(n, m)
        out = chosen_block_attention(Q, K, V, b, g, table(p, 2, np.int64))
        print("\n".join(" ".join("%.6f" % x for x in row) for row in out))


main()

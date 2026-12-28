import math
import sys
import numpy as np


def chosen_block_attention(Q, K, V, b, g, pairs):
    n, d = len(Q), len(Q[0])
    root = math.sqrt(d)
    Q, K, V = Q.tolist(), K.tolist(), V.tolist()
    blocks = (n + b - 1) // b
    hears = [set(j for j in [i - 1, i, i + 1] + list(range(g)) if 0 <= j < blocks) for i in range(blocks)]
    for i, j in pairs:
        hears[int(i)].add(int(j))
    out = []
    for t in range(n):
        q = Q[t]
        who = [s for j in sorted(hears[t // b]) for s in range(j * b, min(n, (j + 1) * b))]
        score = [sum(x * y for x, y in zip(q, K[s])) / root for s in who]
        top = max(score)
        weight = [math.exp(x - top) for x in score]
        total = sum(weight)
        out.append([sum(w * V[s][c] for w, s in zip(weight, who)) / total for c in range(len(V[0]))])
    return np.array(out)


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

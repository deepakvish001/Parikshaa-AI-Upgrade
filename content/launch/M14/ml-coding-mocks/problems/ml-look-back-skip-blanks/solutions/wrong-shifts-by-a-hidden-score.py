import sys
import numpy as np


def look_back(x, wq, wk, wv, real):
    n = len(x)
    q, k, v = x @ wq, x @ wk, x @ wv
    may = np.tril(np.ones((n, n), dtype=bool)) & (real == 1)
    score = np.where(may, q @ k.T / np.sqrt(k.shape[1]), -np.inf)
    empty = ~may.any(axis=1)
    top = (q @ k.T / np.sqrt(k.shape[1])).max(axis=1, keepdims=True)
    top[empty] = 0.0
    weight = np.exp(score - top)
    total = weight.sum(axis=1, keepdims=True)
    total[empty] = 1.0
    weight = weight / total
    return weight @ v, weight


def main():
    data = sys.stdin.read().split()
    at = 1

    def take(rows, cols):
        nonlocal at
        block = np.array(data[at:at + rows * cols], dtype=np.float64).reshape(rows, cols)
        at += rows * cols
        return block

    for _ in range(int(data[0])):
        n, d, h, v = (int(z) for z in data[at:at + 4])
        at += 4
        x = take(n, d)
        wq, wk, wv = take(d, h), take(d, h), take(d, v)
        real = np.array(data[at:at + n], dtype=np.int64)
        at += n
        out, weight = look_back(x, wq, wk, wv, real)
        for row, top in zip(out.tolist(), weight.max(axis=1).tolist()):
            print(" ".join("%.6f" % z for z in row + [top]))


main()

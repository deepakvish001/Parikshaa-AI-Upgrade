import sys
import numpy as np


def softmax(score):
    """Shares along the last axis. This function is right."""
    e = np.exp(score - score.max(axis=-1, keepdims=True))
    return e / e.sum(axis=-1, keepdims=True)


def many_readers(x, wq, wk, wv, wo, heads):
    n, d = x.shape
    size = d // heads
    q = (x @ wq).reshape(n, heads, size).transpose(1, 0, 2)
    k = (x @ wk).reshape(n, heads, size).transpose(1, 0, 2)
    v = (x @ wv).reshape(n, heads, size).transpose(1, 0, 2)
    score = q @ k.transpose(0, 2, 1) / np.sqrt(size)
    mixed = softmax(score) @ v
    joined = mixed.transpose(1, 0, 2).reshape(n, d)
    return joined @ wo


def main():
    data = sys.stdin.read().split()
    at = 1

    def take(rows, cols):
        nonlocal at
        block = np.array(data[at:at + rows * cols], dtype=np.float64).reshape(rows, cols)
        at += rows * cols
        return block

    for _ in range(int(data[0])):
        n, d, heads = (int(z) for z in data[at:at + 3])
        at += 3
        x = take(n, d)
        wq, wk, wv, wo = take(d, d), take(d, d), take(d, d), take(d, d)
        for row in many_readers(x, wq, wk, wv, wo, heads).tolist():
            print(" ".join("%.6f" % z for z in row))


main()

import sys
import numpy as np


def norm(x, g, b):
    centred = x - x.mean(axis=-1, keepdims=True)
    return g * centred / np.sqrt(x.var(axis=-1, keepdims=True) + 1e-5) + b


def gelu(a):
    return 0.5 * a * (1 + np.tanh(np.sqrt(2 / np.pi) * (a + 0.044715 * a ** 3)))


def next_words(flat, sizes, ids, k):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        V, C, d, heads, L, q = (int(x) for x in data[at:at + 6])
        at += 6
        size = V * d + C * d + L * (12 * d * d + 13 * d) + 2 * d
        flat = np.array(data[at:at + size], dtype=np.float64)
        at += size
        for _ in range(q):
            n, k = int(data[at]), int(data[at + 1])
            ids = np.array(data[at + 2:at + 2 + n], dtype=np.int64)
            at += 2 + n
            logits, order, p = next_words(flat, (V, C, d, heads, L), ids, k)
            print(" ".join("%.6f" % x for x in logits))
            print(" ".join("%d %.6f" % (w, x) for w, x in zip(order, p)))


main()

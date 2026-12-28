import sys
import numpy as np


def norm(x, g, b):
    centred = x - x.mean(axis=-1, keepdims=True)
    return g * centred / np.sqrt(x.var(axis=-1, keepdims=True) + 1e-5) + b


def gelu(a):
    return 0.5 * a * (1 + np.tanh(np.sqrt(2 / np.pi) * (a + 0.044715 * a ** 3)))


def next_words(flat, sizes, ids, k):
    V, C, d, heads, L = sizes
    place = 0

    def take(*shape):
        nonlocal place
        n = int(np.prod(shape))
        place += n
        return flat[place - n:place].reshape(shape)

    E, P = take(V, d), take(C, d)
    ids = ids[-C:]
    n = len(ids)
    x = E[ids] + P[:n]
    hidden = np.triu(np.ones((n, n), dtype=bool), 1)
    size = d // heads
    for _ in range(L):
        g1, b1, Wa, ba, Wo, bo = take(d), take(d), take(d, 3 * d), take(3 * d), take(d, d), take(d)
        g2, b2, F1, c1, F2, c2 = take(d), take(d), take(d, 4 * d), take(4 * d), take(4 * d, d), take(d)
        mix = norm(x, g1, b1) @ Wa + ba
        Q, K, U = (part.reshape(n, heads, size).transpose(1, 0, 2) for part in np.split(mix, 3, axis=1))
        s = Q @ K.transpose(0, 2, 1) / np.sqrt(size)
        s[:, hidden] = -np.inf
        w = np.exp(s - s.max(axis=-1, keepdims=True))
        w = w / w.sum(axis=-1, keepdims=True)
        x = x + (w @ U).transpose(1, 0, 2).reshape(n, d) @ Wo + bo
        x = x + gelu(norm(x, g2, b2) @ F1 + c1) @ F2 + c2
    last = norm(x[-1], take(d), take(d))
    logits = (E * last).sum(axis=1)
    p = np.exp(logits - logits.max())
    p = p / p.sum()
    order = np.argsort(-logits, kind="stable")[:k]
    return logits, order, p[order] / p[order].sum()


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

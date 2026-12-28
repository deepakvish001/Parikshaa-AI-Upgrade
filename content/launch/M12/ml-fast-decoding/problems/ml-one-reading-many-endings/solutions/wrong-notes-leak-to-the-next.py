import sys
import numpy as np


def log_softmax(z):
    z = z - z.max(axis=-1, keepdims=True)
    return z - np.log(np.exp(z).sum(axis=-1, keepdims=True))


def score_endings(prompt, endings, E, u, Wq, Wk, Wv, U):
    n, h = len(prompt), U.shape[0]
    X = E[prompt] + np.arange(n)[:, None] * u
    K, W = X @ Wk, X @ Wv
    att = np.exp(log_softmax(K @ (X[-1] @ Wq) / np.sqrt(h)))
    first = log_softmax((att @ W) @ U)
    out = np.empty(len(endings))
    for i, e in enumerate(endings):
        out[i] = first[e[0]]
        m = len(e) - 1
        if m == 0:
            continue
        x = E[e[:-1]] + (n + np.arange(m))[:, None] * u
        keys = np.concatenate((K, x @ Wk))
        values = np.concatenate((W, x @ Wv))
        raw = (x @ Wq) @ keys.T / np.sqrt(h)
        raw[:, n:][np.triu(np.ones((m, m), dtype=bool), 1)] = -np.inf
        o = np.exp(log_softmax(raw)) @ values
        out[i] += log_softmax(o @ U)[np.arange(m), e[1:]].sum()
        K, W = keys, values
        n = len(K)
    return out


def main():
    data = sys.stdin.read().split()
    at = 0

    def take(k):
        nonlocal at
        at += k
        return data[at - k:at]

    def table(r, c):
        return np.array(take(r * c), dtype=np.float64).reshape(r, c)

    for _ in range(int(take(1)[0])):
        V, d, h, n, M = map(int, take(5))
        prompt = np.array(take(n), dtype=np.int64)
        endings = []
        for _ in range(M):
            m = int(take(1)[0])
            endings.append(np.array(take(m), dtype=np.int64))
        E, u = table(V, d), table(1, d)[0]
        Wq, Wk, Wv, U = table(d, h), table(d, h), table(d, h), table(h, V)
        for s in score_endings(prompt, endings, E, u, Wq, Wk, Wv, U):
            print("%.6f" % s)


main()

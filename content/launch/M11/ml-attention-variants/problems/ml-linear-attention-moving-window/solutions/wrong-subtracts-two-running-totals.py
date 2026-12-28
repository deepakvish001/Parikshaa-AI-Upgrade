import sys
import numpy as np


def window_attention(F, G, V, w):
    n, d = F.shape
    w = min(w, n)
    items = np.concatenate([G[:, :, None], G[:, :, None] * V[:, None, :]], axis=2)
    blocks = (n + w - 1) // w
    padded = np.zeros((blocks * w,) + items.shape[1:])
    padded[:n] = items
    cut = padded.reshape((blocks, w) + items.shape[1:])
    start = np.cumsum(cut, axis=1).reshape(padded.shape)
    end = np.cumsum(cut[:, ::-1], axis=1)[:, ::-1].reshape(padded.shape)
    np.seterr(all="ignore")
    run = np.cumsum(items, axis=0)
    total = run.copy()
    total[w:] -= run[:-w]
    first = np.arange(n) - w + 1
    mixed = np.einsum("td,tdx->tx", F, total)
    return mixed[:, 1:] / mixed[:, :1]
    first = np.arange(n) - w + 1
    both = np.flatnonzero((first > 0) & (first % w != 0))
    total[both] += end[first[both]]
    mixed = np.einsum("td,tdx->tx", F, total)
    return mixed[:, 1:] / mixed[:, :1]


def made(n, d, e, seed):
    i = np.arange(n, dtype=np.int64)[:, None]
    j = np.arange(2 * d + e, dtype=np.int64)[None, :]
    u = ((i + 1) ** 2 * (7919 * j + 104729) + (i + 1) * seed) % 1000003
    power = np.where(j < d, u // 9 % 18 - 9, 8 - 18 * i // n)
    feature = (1 + u % 9) * 10.0 ** power
    return feature[:, :d], feature[:, d:2 * d], (u[:, 2 * d:] % 2001) / 10 - 100


def main():
    data = sys.stdin.read().split()
    at = 1

    def table(rows, cols):
        nonlocal at
        out = np.array(data[at:at + rows * cols], dtype=np.float64).reshape(rows, cols)
        at += rows * cols
        return out

    for _ in range(int(data[0])):
        n, w, d, e, seed, step = (int(x) for x in data[at:at + 6])
        at += 6
        F, G, V = made(n, d, e, seed) if seed else (table(n, d), table(n, d), table(n, e))
        out = window_attention(F, G, V, w)
        shown = list(range(step - 1, n, step))
        if shown[-1] != n - 1:
            shown.append(n - 1)
        print("\n".join(" ".join("%.6f" % x for x in out[i]) for i in shown))


main()

import sys
import numpy as np


def difference_attention(Q, K, V, L, lam0):
    H, _, d = L.shape
    n = len(Q)
    q = Q.reshape(n, H, 2, d)
    k = K.reshape(n, H, 2, d)
    v = V.reshape(n, H, -1)
    score = np.einsum("thid,shid->hits", q, k) / np.sqrt(d)
    score[..., np.triu(np.ones((n, n), dtype=bool), 1)] = -np.inf
    score -= score.max(axis=-1, keepdims=True)
    lam_ = np.exp((L[:, 0] * L[:, 1]).sum(axis=1)) - np.exp((L[:, 2] * L[:, 3]).sum(axis=1)) + lam0
    joined = np.where(np.isinf(score[:, 0]), -np.inf, score[:, 0] - lam_[:, None, None] * np.where(np.isinf(score[:, 1]), 0, score[:, 1]))
    joined -= joined.max(axis=-1, keepdims=True)
    joined = np.exp(joined) / np.exp(joined).sum(axis=-1, keepdims=True)
    maps = np.exp(score)
    maps /= maps.sum(axis=-1, keepdims=True)
    lam = np.exp((L[:, 0] * L[:, 1]).sum(axis=1)) - np.exp((L[:, 2] * L[:, 3]).sum(axis=1)) + lam0
    weight = joined
    x = np.einsum("hts,she->the", weight, v)
    size = np.sqrt((x * x).mean(axis=-1, keepdims=True) + 1e-5)
    return ((1 - lam0) * x / size).reshape(n, -1)


def main():
    data = sys.stdin.read().split()
    at = 1

    def table(*shape):
        nonlocal at
        size = int(np.prod(shape))
        out = np.array(data[at:at + size], dtype=np.float64).reshape(shape)
        at += size
        return out

    for _ in range(int(data[0])):
        n, H, d, e = (int(x) for x in data[at:at + 4])
        lam0 = float(data[at + 4])
        at += 5
        L, Q, K, V = table(H, 4, d), table(n, 2 * H * d), table(n, 2 * H * d), table(n, H * e)
        out = difference_attention(Q, K, V, L, lam0)
        print("\n".join(" ".join("%.6f" % x for x in row) for row in out))


main()

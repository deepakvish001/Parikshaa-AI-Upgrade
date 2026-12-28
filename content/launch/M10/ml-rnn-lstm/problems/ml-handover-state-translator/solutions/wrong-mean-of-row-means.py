import sys
import numpy as np


def handover(src, src_len, tgt, tgt_len, truth, go, enc, dec):
    E, W, U, b = enc
    N, S = src.shape
    M = tgt.shape[1]
    h = np.zeros((N, len(b)))
    for t in range(S):
        new = np.tanh(E[src[:, t]] @ W + h @ U + b)
        h = np.where((t < src_len)[:, None], new, h)
    E, W, U, b, V, c = dec
    rows = np.arange(N)
    picks = np.full((N, M), -1, dtype=np.int64)
    total = 0.0
    fed = np.full(N, go)
    for j in range(M):
        if j > 0:
            fed = np.where(truth[:, j] == 1, tgt[:, j - 1], own)
        h = np.tanh(E[fed] @ W + h @ U + b)
        scores = h @ V + c
        own = scores.argmax(axis=1)
        scores = scores - scores.max(axis=1, keepdims=True)
        logp = scores - np.log(np.exp(scores).sum(axis=1, keepdims=True))
        real = j < tgt_len
        total -= (logp[rows, tgt[:, j]] / tgt_len)[real].sum() * tgt_len.sum() / N
        picks[real, j] = own[real]
    return total / tgt_len.sum(), picks


def main():
    data = sys.stdin.read().split()
    at = 0

    def take(*shape, kind=np.float64):
        nonlocal at
        size = int(np.prod(shape))
        part = np.array(data[at:at + size], dtype=kind).reshape(shape)
        at += size
        return part

    for _ in range(int(take(1)[0])):
        N, S, M, H = (int(v) for v in take(4))
        P, D, K, G, go = (int(v) for v in take(5))
        src_len, tgt_len = take(N, kind=np.int64), take(N, kind=np.int64)
        src = take(N, S, kind=np.int64)
        tgt = take(N, M, kind=np.int64)
        truth = take(N, M, kind=np.int64)
        enc = (take(P, D), take(D, H), take(H, H), take(H))
        dec = (take(K, G), take(G, H), take(H, H), take(H), take(H, K), take(K))
        loss, picks = handover(src, src_len, tgt, tgt_len, truth, go, enc, dec)
        print("%.6f" % loss)
        for row in picks:
            print(" ".join(str(int(v)) for v in row))


main()

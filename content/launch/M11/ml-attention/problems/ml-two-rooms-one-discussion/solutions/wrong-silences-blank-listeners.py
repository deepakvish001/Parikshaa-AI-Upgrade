import sys
import numpy as np


def listen(listeners, speakers, WQ, WK, WV, lengths):
    source = listeners if speakers is None else speakers
    Q = listeners @ WQ
    K = source @ WK
    V = source @ WV
    scores = Q @ K.transpose(0, 2, 1) / np.sqrt(WK.shape[1])
    real = np.arange(source.shape[1])[None, None, :] < lengths[:, None, None]
    scores = np.where(real, scores, -np.inf)
    weights = np.exp(scores - scores.max(axis=2, keepdims=True))
    weights /= weights.sum(axis=2, keepdims=True)
    out = weights @ V
    if speakers is None:
        out = out * (np.arange(out.shape[1])[None, :, None] < lengths[:, None, None])
    return out


def main():
    data = sys.stdin.read().split()
    at = 1

    def take(*shape):
        nonlocal at
        size = int(np.prod(shape))
        out = np.array(data[at:at + size], dtype=np.float64).reshape(shape)
        at += size
        return out

    for _ in range(int(data[0])):
        b, n, d, m, e, k, v = (int(x) for x in take(7))
        lengths = take(b).astype(np.int64)
        listeners = take(b, n, d)
        speakers = take(b, m, e) if m else None
        wide = e if m else d
        WQ, WK, WV = take(d, k), take(wide, k), take(wide, v)
        out = np.asarray(listen(listeners, speakers, WQ, WK, WV, lengths), dtype=np.float64)
        if out.shape != (b, n, v):
            print("wrong shape", *out.shape)
            continue
        for row in out.reshape(b * n, v):
            print(" ".join("%.6f" % x for x in row))


main()

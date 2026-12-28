import sys
import numpy as np


def boxed_weights(S, qpos, kpos, B, e, g):
    c = B.shape[1] // 2
    offset = kpos[None, :] - qpos[:, None]
    r = np.abs(offset)
    edges = e * g ** np.arange(1, c - e, dtype=np.int64)
    far = np.floor(np.log(np.maximum(r, e) / e) / np.log(g)).astype(np.int64)
    b = np.where(r < e, r, np.minimum(e + far, c - 1))
    R = np.where(offset > 0, c + b, b)
    s = S + B[:, R]
    p = np.exp(s - s.max(axis=2, keepdims=True))
    return R, p / p.sum(axis=2, keepdims=True)


def main():
    data = sys.stdin.read().split()
    at = 1

    def take(shape, kind):
        nonlocal at
        size = int(np.prod(shape))
        out = np.array(data[at:at + size], dtype=kind).reshape(shape)
        at += size
        return out

    for _ in range(int(data[0])):
        H, n, m, c, e, g = [int(x) for x in take((6,), np.int64)]
        qpos = take((n,), np.int64)
        kpos = take((m,), np.int64)
        B = take((H, 2 * c), np.float64)
        S = take((H, n, m), np.float64)
        R, W = boxed_weights(S, qpos, kpos, B, e, g)
        for row in R:
            print(" ".join("%d" % x for x in row))
        for row in W.reshape(-1, m):
            print(" ".join("%.6f" % x for x in row))


main()

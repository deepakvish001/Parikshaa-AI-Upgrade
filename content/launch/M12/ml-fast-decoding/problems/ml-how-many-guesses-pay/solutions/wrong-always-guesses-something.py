import sys
import numpy as np


def smallest_best(speeds):
    top = speeds.max(axis=-1, keepdims=True)
    top = speeds[..., 1:].max(axis=-1, keepdims=True)
    return 1 + np.argmax(speeds[..., 1:] >= top - 1e-9, axis=-1)


def best_guess_counts(A, share, c, v):
    M, K = A.shape
    reach = np.cumprod(A, axis=1)
    tokens = np.ones((M, K + 1))
    tokens[:, 1:] += np.cumsum(reach, axis=1)
    cost = 1.0 + np.arange(K + 1) * (c + v)
    speed = tokens / cost
    ks = smallest_best(speed)
    own = speed[np.arange(M), ks]
    together = share.sum() / (share[:, None] * cost / tokens).sum(axis=0)
    k = int(smallest_best(together))
    return ks, own, k, together[k]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        M, K = int(data[at]), int(data[at + 1])
        c, v = float(data[at + 2]), float(data[at + 3])
        at += 4
        share = np.array(data[at:at + M], dtype=np.int64)
        at += M
        A = np.array(data[at:at + M * K], dtype=np.float64).reshape(M, K)
        at += M * K
        ks, own, k, both = best_guess_counts(A, share, c, v)
        print(" ".join(str(int(x)) for x in ks))
        print(" ".join("%.6f" % x for x in own))
        print("%d %.6f" % (k, both))


main()

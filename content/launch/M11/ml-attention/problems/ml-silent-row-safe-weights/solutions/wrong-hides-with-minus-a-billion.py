import sys
import numpy as np


def safe_weights(scores, keep):
    hidden = np.where(keep, scores, -1e9)
    top = hidden.max(axis=1)
    silent = ~keep.any(axis=1)
    hidden = np.where(silent[:, None], -np.inf, hidden)
    top = np.where(silent, 0.0, top)
    e = np.exp(hidden - top[:, None])
    total = np.where(silent, 1.0, e.sum(axis=1))
    return e / total[:, None], np.where(silent, -np.inf, top + np.log(total))


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, m = int(data[at]), int(data[at + 1])
        at += 2
        scores = np.array([float(x) for x in data[at:at + n * m]]).reshape(n, m)
        at += n * m
        keep = np.array(data[at:at + n * m], dtype=np.int64).reshape(n, m) == 1
        at += n * m
        with np.errstate(all="ignore"):
            W, L = safe_weights(scores, keep)
        W, L = np.asarray(W, dtype=np.float64), np.asarray(L, dtype=np.float64)
        if W.shape != (n, m) or L.shape != (n,):
            print("wrong shape", *W.shape, *L.shape)
            continue
        for row, l in zip(W, L):
            print(" ".join("%.6f" % x for x in row), "silent" if l == -np.inf else "%.9g" % l)


main()

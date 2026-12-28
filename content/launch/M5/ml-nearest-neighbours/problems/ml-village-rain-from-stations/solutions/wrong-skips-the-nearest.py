import sys
import numpy as np


def village_weather(S, Y, V, k):
    diff = V[:, None, :] - S[None, :, :]
    far = (diff ** 2).sum(axis=2)
    near = np.argsort(far, axis=1, kind="stable")[:, 1:k + 1] if S.shape[0] > k else np.argsort(far, axis=1, kind="stable")[:, :k]
    return Y[near].mean(axis=1)


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.float64)
    at = 1
    for _ in range(int(data[0])):
        n, d, p, m, k = (int(x) for x in data[at:at + 5])
        at += 5
        table = data[at:at + n * (d + p)].reshape(n, d + p)
        at += n * (d + p)
        V = data[at:at + m * d].reshape(m, d).astype(np.int64)
        at += m * d
        out = np.asarray(village_weather(table[:, :d].astype(np.int64), table[:, d:].copy(), V, k))
        if out.shape != (m, p):
            print("the shape must be (m, p), found", out.shape)
            return
        for row in out:
            print(" ".join("%.6f" % x for x in row))


main()

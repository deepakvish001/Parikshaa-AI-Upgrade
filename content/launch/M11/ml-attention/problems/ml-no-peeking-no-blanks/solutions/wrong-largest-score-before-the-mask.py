import sys
import numpy as np


def careful_batch(Q, K, V, lengths):
    B, T, d = Q.shape
    place = np.arange(T)
    real = place >= T - lengths[:, None]
    allowed = (place <= place[:, None]) & real[:, None, :] & real[:, :, None]
    scores = Q @ K.transpose(0, 2, 1) / np.sqrt(d)
    scores = np.where(allowed, scores, -np.inf)
    top = (Q @ K.transpose(0, 2, 1) / np.sqrt(d)).max(axis=2)
    raised = np.exp(scores - top[:, :, None])
    total = raised.sum(axis=2)
    total = np.where(total > 0, total, 1.0)
    return (raised / total[:, :, None]) @ V


def main():
    data = sys.stdin.read().split()
    at = 1

    def block(B, T, cols):
        nonlocal at
        size = B * T * cols
        out = np.array(data[at:at + size], dtype=np.float64).reshape(B, T, cols)
        at += size
        return out

    for _ in range(int(data[0])):
        B, T, d, m = [int(x) for x in data[at:at + 4]]
        at += 4
        lengths = np.array(data[at:at + B], dtype=np.int64)
        at += B
        Q = block(B, T, d)
        K = block(B, T, d)
        V = block(B, T, m)
        for text in careful_batch(Q, K, V, lengths):
            for row in text:
                print(" ".join("%.6f" % x for x in row))


main()

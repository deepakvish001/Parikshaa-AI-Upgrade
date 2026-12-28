import sys
import numpy as np


def train_with_ring(A, left, right, Q, m, lr, T):
    def unit(rows):
        size = np.sqrt((rows * rows).sum(axis=1, keepdims=True))
        size = np.where(size < 1e-12, np.inf, size)
        return rows / size, size

    A = A.copy()
    B = A.copy()
    n = left.shape[1]
    ring = np.zeros((Q, A.shape[1]))
    filled, slot = 0, 0
    losses = np.zeros(len(left))
    for s in range(len(left)):
        q, size = unit(left[s] @ A)
        keys, _ = unit(right[s] @ B)
        stay = np.arange(max(0, n - Q), n)
        ring[(slot + stay) % Q] = keys[stay]
        filled = min(Q, filled + n)
        known = ring[:filled].copy()
        own = (q * keys).sum(axis=1, keepdims=True)
        scores = np.concatenate([own, q @ known.T], axis=1) / T
        top = scores.max(axis=1, keepdims=True)
        share = np.exp(scores - top)
        total = share.sum(axis=1, keepdims=True)
        share = share / total
        losses[s] = (np.log(total) + top - scores[:, :1]).mean()
        e = ((share[:, :1] - 1) * keys + share[:, 1:] @ known) / T
        e = (e - (e * q).sum(axis=1, keepdims=True) * q) / size
        A = A - lr * (left[s].T @ e) / n
        B = m * B + (1 - m) * A
        stay = np.arange(max(0, n - Q), n)
        ring[(slot + stay) % Q] = keys[stay]
        slot = (slot + n) % Q
        filled = min(Q, filled + n)
    return losses, ring, slot


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        S, n, D, d, Q = (int(v) for v in data[at:at + 5])
        m, lr, T = (float(v) for v in data[at + 5:at + 8])
        at += 8
        A = np.array(data[at:at + D * d], dtype=np.float64).reshape(D, d)
        at += D * d
        size = S * 2 * n * D
        views = np.array(data[at:at + size], dtype=np.float64).reshape(S, 2, n, D)
        at += size
        losses, ring, slot = train_with_ring(A, views[:, 0], views[:, 1], Q, m, lr, T)
        print(" ".join("%.6f" % v for v in losses))
        print("%d" % slot)
        for row in np.asarray(ring).tolist():
            print(" ".join("%.6f" % v for v in row))


main()

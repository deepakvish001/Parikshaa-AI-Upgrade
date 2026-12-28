import sys
import numpy as np


def train_in_slices(w, grads, lr, b1, b2, eps, clip):
    K, P, N = grads.shape
    w = w.astype(np.float64)
    size = np.full(P, N // P)
    size[:N % P] += 1
    ends = np.cumsum(size)
    cuts = [slice(e - s, e) for s, e in zip(size.tolist(), ends.tolist())]
    m = [np.zeros(s) for s in size]
    v = [np.zeros(s) for s in size]
    lengths = np.zeros(K)
    for k in range(1, K + 1):
        rows = np.sqrt((grads[k - 1] ** 2).sum(axis=1, keepdims=True))
        small = grads[k - 1] * np.minimum(1.0, clip / np.maximum(rows, 1e-300))
        parts = [small[:, c].mean(axis=0) for c in cuts]
        length = np.sqrt(sum(float(g @ g) for g in parts))
        lengths[k - 1] = length
        scale = clip / length if length > clip else 1.0
        for p, c in enumerate(cuts):
            g = parts[p] * scale
            m[p] = b1 * m[p] + (1 - b1) * g
            v[p] = b2 * v[p] + (1 - b2) * g * g
            w[c] -= lr * (m[p] / (1 - b1 ** k)) / (np.sqrt(v[p] / (1 - b2 ** k)) + eps)
    return w, lengths, 2 * size, (N - size) + (P - 1) * (1 + size)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        K, P, N = int(data[at]), int(data[at + 1]), int(data[at + 2])
        lr, b1, b2, eps, clip = [float(x) for x in data[at + 3:at + 8]]
        at += 8
        w = np.array(data[at:at + N], dtype=np.float64)
        at += N
        grads = np.array(data[at:at + K * P * N], dtype=np.float64).reshape(K, P, N)
        at += K * P * N
        w, lengths, kept, sent = train_in_slices(w, grads, lr, b1, b2, eps, clip)
        print(" ".join("%.6f" % x for x in w))
        print(" ".join("%.6f" % x for x in lengths))
        for a, b in zip(kept, sent):
            print(int(a), int(b))


main()

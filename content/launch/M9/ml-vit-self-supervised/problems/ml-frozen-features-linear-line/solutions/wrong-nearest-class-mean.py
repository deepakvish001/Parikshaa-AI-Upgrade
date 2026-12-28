import sys
import numpy as np


def probe(train, labels, unseen, classes):
    mean = train.mean(axis=0)
    spread = train.std(axis=0)
    spread[spread < 1e-9 * np.maximum(1.0, np.abs(mean))] = 1.0
    x = (train - mean) / spread
    n, d = x.shape
    rate = 2.0 / (np.linalg.norm(x, 2) ** 2 / n + 1.0)
    want = np.eye(classes)[labels]
    w, b = np.zeros((d, classes)), np.zeros(classes)
    vw, vb = np.zeros_like(w), np.zeros_like(b)
    centres = np.stack([x[labels == k].mean(axis=0) for k in range(classes)])
    far = (((unseen - mean) / spread)[:, None, :] - centres[None]) ** 2
    return far.sum(axis=2).argmin(axis=1)
    for _ in range(800):
        s = x @ w + b
        p = np.exp(s - s.max(axis=1, keepdims=True))
        p /= p.sum(axis=1, keepdims=True)
        p -= want
        vw = 0.95 * vw - rate * (x.T @ p) / n
        vb = 0.95 * vb - rate * p.mean(axis=0)
        w += vw
        b += vb
    return np.argmax((unseen - mean) / spread @ w + b, axis=1)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, m, D, K = [int(x) for x in data[at:at + 4]]
        at += 4
        train = np.array(data[at:at + n * D], dtype=np.float64).reshape(n, D)
        at += n * D
        labels = np.array(data[at:at + n], dtype=np.int64)
        at += n
        unseen = np.array(data[at:at + m * D], dtype=np.float64).reshape(m, D)
        at += m * D
        print(" ".join(str(int(c)) for c in probe(train, labels, unseen, K)))


main()

import sys
import numpy as np


def predict_new(old, answer, new):
    n = len(old)
    order = np.argsort(old, axis=0, kind="stable")
    values = np.take_along_axis(old, order, axis=0)
    ones = np.cumsum(answer[order], axis=0)
    seen = np.arange(1, n + 1)[:, None]
    right = (seen - ones) + (answer.sum() - ones)
    real = np.vstack([values[1:] != values[:-1], np.ones((1, old.shape[1]), dtype=bool)])
    best = np.where(real, np.maximum(right, n - right), 0).max(axis=0) / n
    keep = (best <= 0.9) & (old.max(axis=0) > old.min(axis=0))
    keep = np.arange(old.shape[1]) == np.argmax(np.where(keep, best, 0))
    mean, spread = old[:, keep].mean(axis=0), old[:, keep].std(axis=0)
    left = np.column_stack([(old[:, keep] - mean) / spread, np.ones(n)])
    weights = np.linalg.lstsq(left, 2.0 * answer - 1.0, rcond=None)[0]
    score = (new[:, keep] - mean) / spread @ weights[:-1] + weights[-1]
    return (score > 0).astype(np.int64)


def main():
    data = sys.stdin.read().split()
    at = 2
    for _ in range(int(data[0])):
        n, u, d = (int(w) for w in data[at:at + 3])
        at += 3
        old = np.array(data[at:at + n * d], dtype=np.float64).reshape(n, d)
        at += n * d
        answer = np.array(data[at:at + n], dtype=np.int64)
        at += n
        new = np.array(data[at:at + u * d], dtype=np.float64).reshape(u, d)
        at += u * d
        print(" ".join("%d" % p for p in predict_new(old, answer, new)))


main()

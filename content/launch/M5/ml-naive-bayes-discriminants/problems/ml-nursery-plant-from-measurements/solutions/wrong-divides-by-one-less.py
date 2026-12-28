import sys
import numpy as np


def name_plants(X, y, K, floor, Q):
    mean = np.array([X[y == c].mean(axis=0) for c in range(K)])
    var = np.array([X[y == c].var(axis=0) * (y == c).sum() / max((y == c).sum() - 1, 1) for c in range(K)])
    var = np.maximum(var, floor)
    share = np.bincount(y, minlength=K) / len(y)
    gap = (Q[:, None, :] - mean[None, :, :]) ** 2 / var
    scores = np.log(share) - 0.5 * (np.log(2 * np.pi * var) + gap).sum(axis=2)
    top = scores.max(axis=1, keepdims=True)
    pick = np.argmax(scores >= top - 1e-6, axis=1)
    return pick, scores[np.arange(len(Q)), pick]


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []
    for _ in range(int(data[0])):
        n, D, K, m = [int(x) for x in data[at:at + 4]]
        floor = float(data[at + 4])
        at += 5
        rows = np.array(data[at:at + n * (D + 1)], dtype=np.float64).reshape(n, D + 1)
        at += n * (D + 1)
        Q = np.array(data[at:at + m * D], dtype=np.float64).reshape(m, D)
        at += m * D
        pick, score = name_plants(rows[:, 1:], rows[:, 0].astype(np.int64), K, floor, Q)
        for c, s in zip(pick, score):
            out.append("%d %.8f" % (c, s))
    print("\n".join(out))


main()

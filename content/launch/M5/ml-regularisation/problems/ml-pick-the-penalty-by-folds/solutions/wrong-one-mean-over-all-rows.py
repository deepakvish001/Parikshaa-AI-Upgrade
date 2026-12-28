import sys
import numpy as np


def pick_penalty(X, y, fold, lams):
    K = int(fold.max())
    table = np.zeros((K, len(lams)))
    for k in range(K):
        hidden = fold == k + 1
        A, b = X[~hidden], y[~hidden]
        clue_mean, y_mean = A.mean(axis=0), b.mean()
        C = A - clue_mean
        size, V = np.linalg.eigh(C.T @ C)
        part = V.T @ (C.T @ (b - y_mean))
        W = V @ (part[:, None] / (np.maximum(size, 0.0)[:, None] + lams[None, :]))
        guess = y_mean + (X[hidden] - clue_mean) @ W
        table[k] = ((y[hidden][:, None] - guess) ** 2).mean(axis=0)
    share = np.bincount(fold, minlength=K + 1)[1:] / len(y)
    means = share @ table
    errors = table.std(axis=0, ddof=1) / np.sqrt(K)
    near = np.flatnonzero(means <= means.min() + 1e-6)
    best = near[np.argmax(lams[near])]
    good = means <= means[best] + errors[best] + 1e-6
    return means, lams[best], errors[best], lams[good].max()


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, K, L = (int(v) for v in data[at:at + 4])
        at += 4
        X = np.array(data[at:at + n * d], dtype=np.float64).reshape(n, d)
        at += n * d
        y = np.array(data[at:at + n], dtype=np.float64)
        at += n
        fold = np.array(data[at:at + n], dtype=np.int64)
        at += n
        lams = np.array(data[at:at + L], dtype=np.float64)
        at += L
        means, best, error, chosen = pick_penalty(X, y, fold, lams)
        print(" ".join("%.9f" % v for v in means))
        print("%.9f %.9f %.9f" % (best, error, chosen))


main()

import sys
import numpy as np


def pick_penalty(X, y, fold, lams):
    X, y, fold, lams = X.tolist(), y.tolist(), fold.tolist(), lams.tolist()
    K, d = max(fold), len(X[0])
    errors = [[] for _ in lams]
    for k in range(1, K + 1):
        learn = [(r, t) for r, t, f in zip(X, y, fold) if f != k]
        hidden = [(r, t) for r, t, f in zip(X, y, fold) if f == k]
        mean = [sum(c) / len(learn) for c in zip(*(r for r, _ in learn))]
        my = sum(t for _, t in learn) / len(learn)
        columns = list(zip(*[[a - m for a, m in zip(r, mean)] for r, _ in learn]))
        left = [t - my for _, t in learn]
        gram = [[0.0] * d for _ in range(d)]
        for i in range(d):
            for j in range(i, d):
                gram[i][j] = gram[j][i] = sum(a * b for a, b in zip(columns[i], columns[j]))
        right = [sum(a * b for a, b in zip(c, left)) for c in columns]
        for at, lam in enumerate(lams):
            M = [row + [r] for row, r in zip(gram, right)]
            for i in range(d):
                M[i][i] += lam
            for i in range(d):
                top = M[i]
                for j in range(i + 1, d):
                    q = M[j][i] / top[i]
                    if q:
                        M[j] = M[j][:i] + [a - q * b for a, b in zip(M[j][i:], top[i:])]
            w = [0.0] * d
            for i in range(d - 1, -1, -1):
                w[i] = (M[i][d] - sum(a * b for a, b in zip(M[i][i + 1:d], w[i + 1:]))) / M[i][i]
            base = my - sum(a * b for a, b in zip(mean, w))
            errors[at].append(sum((t - base - sum(a * b for a, b in zip(r, w))) ** 2 for r, t in hidden) / len(hidden))
    means = [sum(e) / K for e in errors]
    low = min(means)
    best = max((lam, i) for i, lam in enumerate(lams) if means[i] <= low + 1e-6)[1]
    shake = (sum((e - means[best]) ** 2 for e in errors[best]) / (K - 1) / K) ** 0.5
    chosen = max(lam for lam, m in zip(lams, means) if m <= means[best] + shake + 1e-6)
    return means, lams[best], shake, chosen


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

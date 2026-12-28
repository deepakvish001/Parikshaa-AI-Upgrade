import sys


def solve(A, b):
    n = len(b)
    M = [A[i][:] + [b[i]] for i in range(n)]
    for c in range(n):
        p = max(range(c, n), key=lambda r: abs(M[r][c]))
        M[c], M[p] = M[p], M[c]
        for r in range(c + 1, n):
            f = M[r][c] / M[c][c]
            for q in range(c, n + 1):
                M[r][q] -= f * M[c][q]
    x = [0.0] * n
    for i in range(n - 1, -1, -1):
        x[i] = (M[i][n] - sum(M[i][q] * x[q] for q in range(i + 1, n))) / M[i][i]
    return x


def pick_penalty(X, y, fold, lams):
    K = max(fold)
    means, errors = [], []
    for lam in lams:
        scores = []
        for k in range(1, K + 1):
            # the base is the weight of a clue that is always 1
            rows = [[1.0] + X[i] for i in range(len(y)) if fold[i] != k]
            goal = [y[i] for i in range(len(y)) if fold[i] != k]
            size = len(rows[0])
            A = [[sum(r[p] * r[q] for r in rows) for q in range(size)] for p in range(size)]
            for p in range(1, size):
                A[p][p] += lam
            w = solve(A, [sum(r[p] * g for r, g in zip(rows, goal)) for p in range(size)])
            miss = [y[i] - w[0] - sum(a * b for a, b in zip(X[i], w[1:])) for i in range(len(y)) if fold[i] == k]
            scores.append(sum(m * m for m in miss) / len(miss))
        mean = sum(scores) / K
        means.append(mean)
        errors.append((sum((s - mean) ** 2 for s in scores) / (K - 1) / K) ** 0.5)
    low = min(means)
    best = max((lam, i) for i, lam in enumerate(lams) if means[i] <= low + 1e-6)[1]
    limit = means[best] + errors[best] + 1e-6
    chosen = max(lam for i, lam in enumerate(lams) if means[i] <= limit)
    return means, lams[best], errors[best], chosen


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, K, L = (int(v) for v in data[at:at + 4])
        at += 4
        X = []
        for _ in range(n):
            X.append([float(v) for v in data[at:at + d]])
            at += d
        y = [float(v) for v in data[at:at + n]]
        at += n
        fold = [int(v) for v in data[at:at + n]]
        at += n
        lams = [float(v) for v in data[at:at + L]]
        at += L
        means, best, error, chosen = pick_penalty(X, y, fold, lams)
        print(" ".join("%.9f" % v for v in means))
        print("%.9f %.9f %.9f" % (best, error, chosen))


main()

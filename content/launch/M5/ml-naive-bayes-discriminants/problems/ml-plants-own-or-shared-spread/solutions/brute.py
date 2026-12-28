import sys
import math


def solve_and_log(A, y):
    d = len(y)
    M = [list(A[i]) + [y[i]] for i in range(d)]
    logs = 0.0
    for c in range(d):
        p = max(range(c, d), key=lambda r: abs(M[r][c]))
        M[c], M[p] = M[p], M[c]
        logs += math.log(abs(M[c][c]))
        for r in range(c + 1, d):
            f = M[r][c] / M[c][c]
            for j in range(c, d + 1):
                M[r][j] -= f * M[c][j]
    x = [0.0] * d
    for i in range(d - 1, -1, -1):
        x[i] = (M[i][d] - sum(M[i][j] * x[j] for j in range(i + 1, d))) / M[i][i]
    return x, logs


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, K, m = (int(x) for x in data[at:at + 4])
        a = float(data[at + 4])
        at += 5
        X = []
        for _ in range(n):
            X.append([float(x) for x in data[at:at + d]])
            at += d
        kind = [int(x) for x in data[at:at + n]]
        at += n
        own, centres, sizes = [], [], []
        shared = [[0.0] * d for _ in range(d)]
        for k in range(K):
            mine = [X[i] for i in range(n) if kind[i] == k]
            mu = [sum(r[j] for r in mine) / len(mine) for j in range(d)]
            C = [[sum((r[p] - mu[p]) * (r[q] - mu[q]) for r in mine) for q in range(d)] for p in range(d)]
            for p in range(d):
                for q in range(d):
                    shared[p][q] += C[p][q] / (n - K)
            own.append(C)
            centres.append(mu)
            sizes.append(len(mine))
        mixed = [[[(1 - a) * own[k][p][q] / (sizes[k] - 1) + a * shared[p][q] for q in range(d)] for p in range(d)] for k in range(K)]
        for _ in range(m):
            x = [float(v) for v in data[at:at + d]]
            at += d
            scores = []
            for k in range(K):
                diff = [p - q for p, q in zip(x, centres[k])]
                z, logs = solve_and_log(mixed[k], diff)
                scores.append(math.log(sizes[k] / n) - 0.5 * logs - 0.5 * sum(p * q for p, q in zip(diff, z)))
            best = max(scores)
            pick = min(k for k in range(K) if scores[k] >= best - 1e-7)
            print("%d %.6f" % (pick, scores[pick]))


main()

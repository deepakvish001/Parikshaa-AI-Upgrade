import sys
import math


def solve(A, y):
    d = len(y)
    M = [list(A[i]) + [y[i]] for i in range(d)]
    for c in range(d):
        p = max(range(c, d), key=lambda r: abs(M[r][c]))
        M[c], M[p] = M[p], M[c]
        for r in range(d):
            if r != c:
                f = M[r][c] / M[c][c]
                for j in range(c, d + 1):
                    M[r][j] -= f * M[c][j]
    return [M[i][d] / M[i][i] for i in range(d)]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, K, m = (int(x) for x in data[at:at + 4])
        at += 4
        X = []
        for _ in range(n):
            X.append([float(x) for x in data[at:at + d]])
            at += d
        kind = [int(x) for x in data[at:at + n]]
        at += n
        S = [[0.0] * d for _ in range(d)]
        centres, sizes = [], []
        for k in range(K):
            mine = [X[i] for i in range(n) if kind[i] == k]
            mu = [sum(r[j] for r in mine) / len(mine) for j in range(d)]
            for r in mine:
                for a in range(d):
                    for c in range(d):
                        S[a][c] += (r[a] - mu[a]) * (r[c] - mu[c]) / (n - K)
            centres.append(mu)
            sizes.append(len(mine))
        rules = []
        for k in range(K):
            w = solve(S, centres[k])
            b = math.log(sizes[k] / n) - 0.5 * sum(p * q for p, q in zip(w, centres[k]))
            rules.append((w, b))
            print(" ".join("%.6f" % v for v in w + [b]))
        said = []
        for _ in range(m):
            x = [float(v) for v in data[at:at + d]]
            at += d
            scores = [sum(p * q for p, q in zip(w, x)) + b for w, b in rules]
            best = max(scores)
            said.append(min(k for k in range(K) if scores[k] >= best - 1e-7))
        print(" ".join(map(str, said)))


main()

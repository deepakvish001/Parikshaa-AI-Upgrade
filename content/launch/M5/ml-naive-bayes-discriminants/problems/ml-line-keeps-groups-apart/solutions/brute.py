import sys
import math


def inverse(A):
    d = len(A)
    M = [list(A[i]) + [1.0 if j == i else 0.0 for j in range(d)] for i in range(d)]
    for c in range(d):
        p = max(range(c, d), key=lambda r: abs(M[r][c]))
        M[c], M[p] = M[p], M[c]
        v = M[c][c]
        M[c] = [x / v for x in M[c]]
        for r in range(d):
            if r != c:
                f = M[r][c]
                M[r] = [x - f * y for x, y in zip(M[r], M[c])]
    return [row[d:] for row in M]


def times(M, v):
    return [sum(p * q for p, q in zip(row, v)) for row in M]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, K = (int(x) for x in data[at:at + 3])
        ridge = float(data[at + 3])
        at += 4
        X = []
        for _ in range(n):
            X.append([float(x) for x in data[at:at + d]])
            at += d
        group = [int(x) for x in data[at:at + n]]
        at += n
        mean = [sum(r[j] for r in X) / n for j in range(d)]
        A = [[ridge if i == j else 0.0 for j in range(d)] for i in range(d)]
        B = [[0.0] * d for _ in range(d)]
        centres = []
        for k in range(K):
            mine = [X[i] for i in range(n) if group[i] == k]
            mu = [sum(r[j] for r in mine) / len(mine) for j in range(d)]
            centres.append(mu)
            for p in range(d):
                for q in range(d):
                    B[p][q] += len(mine) * (mu[p] - mean[p]) * (mu[q] - mean[q])
                    A[p][q] += sum((r[p] - mu[p]) * (r[q] - mu[q]) for r in mine)
        back = inverse(A)
        step = [[sum(back[i][k] * B[k][j] for k in range(d)) for j in range(d)] for i in range(d)]
        best = None
        for s in range(d):
            w = [1.0 if j == s else 0.0 for j in range(d)]
            for _ in range(400):
                z = times(step, w)
                size = math.sqrt(sum(v * v for v in z))
                if size < 1e-12:
                    break
                w = [v / size for v in z]
            ratio = sum(p * q for p, q in zip(w, times(B, w))) / sum(p * q for p, q in zip(w, times(A, w)))
            if best is None or ratio > best[0]:
                best = (ratio, w)
        ratio, w = best
        big = max(w, key=abs)
        if big < 0:
            w = [-v for v in w]
        print(" ".join("%.6f" % v for v in w))
        print("%.6f" % ratio)
        print(" ".join("%.6f" % sum(p * q for p, q in zip(w, mu)) for mu in centres))


main()

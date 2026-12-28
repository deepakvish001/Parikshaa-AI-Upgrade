import sys


def centred_fit(X, y, X_new):
    A = [[1.0] + row for row in X]
    k = len(A[0])
    M = [[sum(r[i] * r[j] for r in A) for j in range(k)] + [sum(r[i] * v for r, v in zip(A, y))] for i in range(k)]
    for c in range(k):
        p = max(range(c, k), key=lambda i: abs(M[i][c]))
        M[c], M[p] = M[p], M[c]
        for i in range(k):
            if i != c:
                f = M[i][c] / M[c][c]
                M[i] = [a - f * b for a, b in zip(M[i], M[c])]
    theta = [M[i][k] / M[i][i] for i in range(k)]
    return theta[0], theta[1:], [theta[0] + sum(w * v for w, v in zip(theta[1:], row)) for row in X_new]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, m = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        X, y, X_new = [], [], []
        for _ in range(n):
            row = [float(v) for v in data[at:at + d + 1]]
            at += d + 1
            X.append(row[:-1])
            y.append(row[-1])
        for _ in range(m):
            X_new.append([float(v) for v in data[at:at + d]])
            at += d
        b, w, new = centred_fit(X, y, X_new)
        print(" ".join("%.6f" % v for v in [b] + w))
        print(" ".join("%.6f" % v for v in new))


main()

import sys
import numpy as np


def outside_errors(X, y, lams):
    X = X.tolist(); y = y.tolist(); n = len(X); p = len(X[0])
    errors = []
    G = [[sum(r[a] * r[b] for r in X) for b in range(p)] for a in range(p)]
    c = [sum(r[a] * v for r, v in zip(X, y)) for a in range(p)]
    for lam in lams.tolist():
        M = [[G[i][j] + (lam if i == j else 0.0) for j in range(p)] + [1.0 if i == j else 0.0 for j in range(p)] for i in range(p)]
        for k in range(p):
            f = M[k][k]
            M[k] = [v / f for v in M[k]]
            row = M[k]
            for i in range(p):
                if i != k and M[i][k] != 0.0:
                    f = M[i][k]
                    M[i] = [u - f * v for u, v in zip(M[i], row)]
        inv = [r[p:] for r in M]
        w = [sum(u * v for u, v in zip(r, c)) for r in inv]
        total = 0.0
        for x, v in zip(X, y):
            h = sum(a * sum(q * z for q, z in zip(r, x)) for a, r in zip(x, inv))
            total += ((v - sum(a * q for a, q in zip(x, w))) / (1 - h)) ** 2
        errors.append(total / n)
    low = min(errors)
    best = next(i for i, e in enumerate(errors) if e <= low + 1e-6)
    return lams[best], errors


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.float64)
    at = 1
    for _ in range(int(data[0])):
        n, p, m = (int(v) for v in data[at:at + 3])
        at += 3
        table = data[at:at + n * (p + 1)].reshape(n, p + 1)
        at += n * (p + 1)
        lams = data[at:at + m]
        at += m
        best, errors = outside_errors(table[:, :p], table[:, p], lams)
        print("%.6f" % best)
        print(" ".join("%.6f" % e for e in errors))


main()

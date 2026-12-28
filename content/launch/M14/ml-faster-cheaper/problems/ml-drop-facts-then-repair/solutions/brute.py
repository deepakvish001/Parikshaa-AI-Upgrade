import sys


def solve(A, b):
    m = len(b)
    M = [A[i][:] + [b[i]] for i in range(m)]
    for c in range(m):
        p = max(range(c, m), key=lambda r: abs(M[r][c]))
        M[c], M[p] = M[p], M[c]
        for r in range(m):
            if r != c:
                f = M[r][c] / M[c][c]
                for k in range(c, m + 1):
                    M[r][k] -= f * M[c][k]
    return [M[i][m] / M[i][i] for i in range(m)]


def fit(X, y, keep):
    A = [[sum(r[a] * r[b] for r in X) for b in keep] for a in keep]
    w = solve(A, [sum(r[a] * v for r, v in zip(X, y)) for a in keep])
    error = 0.0
    for r, v in zip(X, y):
        error += (sum(c * r[a] for c, a in zip(w, keep)) - v) ** 2
    return error / len(X), w


def trim_weights(X, y, cut):
    keep = list(range(len(X[0])))
    now, w = fit(X, y, keep)
    order, rises = [], []
    for _ in range(cut):
        tried = [(j, fit(X, y, [a for a in keep if a != j])) for j in keep]
        low = min(e for _, (e, _) in tried)
        j, (e, w) = next(x for x in tried if x[1][0] <= low + 1e-7)
        order.append(j)
        rises.append(e - now)
        now = e
        keep.remove(j)
    full = [0.0] * len(X[0])
    for a, v in zip(keep, w):
        full[a] = v
    return order, rises, full


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, cut = (int(v) for v in data[at:at + 3])
        at += 3
        rows = [[float(v) for v in data[at + i * (d + 1):at + (i + 1) * (d + 1)]] for i in range(n)]
        at += n * (d + 1)
        order, rises, w = trim_weights([r[:d] for r in rows], [r[d] for r in rows], cut)
        print(*order)
        print(*("%.6f" % v for v in rises))
        print(*("%.6f" % v for v in w))


main()

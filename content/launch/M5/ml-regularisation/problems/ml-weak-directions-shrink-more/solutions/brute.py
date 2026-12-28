import sys


def inverse(M):
    k = len(M)
    R = [list(M[a]) + [1.0 if a == b else 0.0 for b in range(k)] for a in range(k)]
    for c in range(k):
        p = max(range(c, k), key=lambda r: abs(R[r][c]))
        R[c], R[p] = R[p], R[c]
        top = R[c][c]
        R[c] = [v / top for v in R[c]]
        for r in range(k):
            if r != c and R[r][c] != 0:
                f = R[r][c]
                R[r] = [v - f * u for v, u in zip(R[r], R[c])]
    return [row[k:] for row in R]


def smallest_eigenvalue(M):
    M = [list(r) for r in M]
    k = len(M)
    for _ in range(60):
        off = sum(M[a][b] ** 2 for a in range(k) for b in range(k) if a != b)
        if off < 1e-22:
            break
        for p in range(k):
            for q in range(p + 1, k):
                if abs(M[p][q]) < 1e-300:
                    continue
                th = (M[q][q] - M[p][p]) / (2 * M[p][q])
                tn = (1 if th >= 0 else -1) / (abs(th) + (th * th + 1) ** 0.5)
                c = 1 / (tn * tn + 1) ** 0.5
                s = tn * c
                for r in range(k):
                    a, b = M[r][p], M[r][q]
                    M[r][p], M[r][q] = c * a - s * b, s * a + c * b
                for r in range(k):
                    a, b = M[p][r], M[q][r]
                    M[p][r], M[q][r] = c * a - s * b, s * a + c * b
    return max(0.0, min(M[a][a] for a in range(k)))


def shrink_report(X, y, lams):
    n, d = len(X), len(X[0])
    cols = [[X[i][j] for i in range(n)] for j in range(d)]
    dot = lambda a, b: sum(p * q for p, q in zip(a, b))
    G = [[dot(a, b) for b in cols] for a in cols]
    xy = [dot(a, y) for a in cols]
    small = G if d <= n else [[dot(a, b) for b in X] for a in X]
    low = smallest_eigenvalue(small)
    out = []
    for lam in lams:
        inv = inverse([[G[a][b] + (lam if a == b else 0.0) for b in range(d)] for a in range(d)])
        w = [dot(row, xy) for row in inv]
        eff = sum(dot(inv[a], G[a]) for a in range(d))
        err = sum((v - dot(row, w)) ** 2 for row, v in zip(X, y))
        out.append([low / (low + lam), eff, err, dot(w, w)])
    return out


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, m = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        X = []
        for _ in range(n):
            X.append([float(v) for v in data[at:at + d]])
            at += d
        y = [float(v) for v in data[at:at + n]]
        at += n
        lams = [float(v) for v in data[at:at + m]]
        at += m
        for row in shrink_report(X, y, lams):
            print(" ".join("%.6f" % v for v in row))


main()

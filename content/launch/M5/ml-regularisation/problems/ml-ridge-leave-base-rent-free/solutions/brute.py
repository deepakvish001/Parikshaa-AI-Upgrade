import sys


def rent_line(X, y, lam):
    rows = [[1.0] + r for r in X]
    k = len(rows[0])
    M = [[sum(r[a] * r[c] for r in rows) for c in range(k)] + [sum(r[a] * v for r, v in zip(rows, y))] for a in range(k)]
    for a in range(1, k):
        M[a][a] += lam
    for c in range(k):
        p = max(range(c, k), key=lambda r: abs(M[r][c]))
        M[c], M[p] = M[p], M[c]
        for r in range(k):
            if r != c:
                f = M[r][c] / M[c][c]
                for q in range(c, k + 1):
                    M[r][q] -= f * M[c][q]
    ans = [M[c][k] / M[c][c] for c in range(k)]
    return ans[0], ans[1:]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, lam = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        X, y = [], []
        for _ in range(n):
            row = [float(v) for v in data[at:at + d + 1]]
            at += d + 1
            X.append(row[:d])
            y.append(row[d])
        b, w = rent_line(X, y, lam)
        print(" ".join("%.9f" % v for v in [b] + w))


main()

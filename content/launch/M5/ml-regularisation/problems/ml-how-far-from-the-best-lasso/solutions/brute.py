import sys


def certify(X, y, lam, W):
    n, d = len(X), len(X[0])
    out = []
    for w in W:
        r = [y[i] - sum(a * b for a, b in zip(X[i], w)) for i in range(n)]
        cost = sum(v * v for v in r) / (2 * n) + lam * sum(abs(v) for v in w)
        square = sum(v * v for v in r)
        if square <= 1e-12:
            out.append((cost, 0.0, cost))
            continue
        along = sum(a * b for a, b in zip(r, y))
        products = [sum(X[i][j] * r[i] for i in range(n)) for j in range(d)]
        tries = [0.0, along / square]
        for p in products:
            if abs(p) > 1e-9:
                tries += [n * lam / p, -n * lam / p]
        best = 0.0
        for c in tries:
            if all(abs(c * p) <= n * lam * (1 + 1e-12) for p in products):
                best = max(best, (c * along - c * c * square / 2) / n)
        out.append((cost, best, cost - best))
    return out


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, m, lam = int(data[at]), int(data[at + 1]), int(data[at + 2]), float(data[at + 3])
        at += 4
        X = []
        for _ in range(n):
            X.append([float(v) for v in data[at:at + d]])
            at += d
        y = [float(v) for v in data[at:at + n]]
        at += n
        W = []
        for _ in range(m):
            W.append([float(v) for v in data[at:at + d]])
            at += d
        for row in certify(X, y, lam, W):
            print("%.9f %.9f %.9f" % row)


main()

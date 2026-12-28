import sys


def leaf(G, H, lam, gamma):
    w = -G / (H + lam)
    return w, G * w + 0.5 * (H + lam) * w * w + gamma


def best_cut(X, g, h, lam, gamma, min_h):
    n, d = len(X), len(X[0])
    w0, before = leaf(sum(g), sum(h), lam, gamma)
    found = []
    for j in range(d):
        values = sorted(set(row[j] for row in X))
        for a, b in zip(values, values[1:]):
            cut = (a + b) / 2
            sides = [[0.0, 0.0], [0.0, 0.0]]
            for i in range(n):
                side = sides[0 if X[i][j] <= cut else 1]
                side[0] += g[i]
                side[1] += h[i]
            if min(sides[0][1], sides[1][1]) < min_h - 1e-9:
                continue
            wl, cl = leaf(sides[0][0], sides[0][1], lam, gamma)
            wr, cr = leaf(sides[1][0], sides[1][1], lam, gamma)
            found.append((before - cl - cr, j, cut, wl, wr))
    top = max([f[0] for f in found], default=0.0)
    if top <= 1e-9:
        return 0.0, -1, 0.0, w0, w0
    for f in found:
        if f[0] >= top - 1e-9:
            return f


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d = int(data[at]), int(data[at + 1])
        lam, gamma, min_h = (float(x) for x in data[at + 2:at + 5])
        at += 5
        g = [float(x) for x in data[at:at + n]]
        h = [float(x) for x in data[at + n:at + 2 * n]]
        at += 2 * n
        X = [[float(x) for x in data[at + i * d:at + i * d + d]] for i in range(n)]
        at += n * d
        print("%.6f %d %.6f %.6f %.6f" % best_cut(X, g, h, lam, gamma, min_h))


main()

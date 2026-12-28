import sys


def restore_step(X, M, fill, W, b, V, c, w):
    d, k = len(c), len(b)
    hid, vis, notes = [], [], []
    for x, m in zip(X, M):
        s = [fill if m[p] else x[p] for p in range(d)]
        h = [max(0.0, b[j] + sum(s[p] * W[p][j] for p in range(d))) for j in range(k)]
        for p in range(d):
            off = c[p] + sum(h[j] * V[j][p] for j in range(k)) - x[p]
            (hid if m[p] else vis).append(off * off)
            notes.append((p, m[p], off, h))
    hidden = sum(hid) / len(hid) if hid else 0.0
    visible = sum(vis) / len(vis) if vis else 0.0
    grad = [[0.0] * d for _ in range(k)]
    for p, scratched, off, h in notes:
        share = w / len(hid) if scratched else (1 - w) / len(vis)
        for j in range(k):
            grad[j][p] += 2 * off * h[j] * share
    return w * hidden + (1 - w) * visible, hidden, visible, grad


def main():
    data = iter(sys.stdin.read().split())

    def table(rows, cols):
        return [[float(next(data)) for _ in range(cols)] for _ in range(rows)]

    for _ in range(int(next(data))):
        n, d, k = int(next(data)), int(next(data)), int(next(data))
        fill, w = float(next(data)), float(next(data))
        X, M, W = table(n, d), table(n, d), table(d, k)
        b, V, c = table(1, k)[0], table(k, d), table(1, d)[0]
        loss, hidden, visible, grad = restore_step(X, M, fill, W, b, V, c, w)
        print("%.6f %.6f %.6f" % (loss, hidden, visible))
        for row in grad:
            print(" ".join("%.6f" % v for v in row))


main()

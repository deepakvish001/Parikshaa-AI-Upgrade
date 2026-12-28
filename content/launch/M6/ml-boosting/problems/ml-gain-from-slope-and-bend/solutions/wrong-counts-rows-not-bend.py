import sys
import numpy as np


def best_cut(X, g, h, lam, gamma, min_h):
    G, H = g.sum(), h.sum()
    whole = -G / (H + lam)
    nothing = (0.0, -1, 0.0, whole, whole)
    if len(X) == 1:
        return nothing
    order = np.argsort(X, axis=0, kind="stable")
    x = np.take_along_axis(X, order, axis=0)
    GL = np.cumsum(g[order], axis=0)[:-1]
    HL = np.cumsum(h[order], axis=0)[:-1]
    GR, HR = G - GL, H - HL
    rows = np.arange(1, len(x))[:, None]
    ok = (x[1:] > x[:-1]) & (rows >= min_h) & (len(x) - rows >= min_h)
    HL, HR = np.where(ok, HL, 1.0), np.where(ok, HR, 1.0)
    gain = 0.5 * (GL ** 2 / (HL + lam) + GR ** 2 / (HR + lam) - G ** 2 / (H + lam)) - gamma
    gain = np.where(ok, gain, -np.inf)
    top = gain.max()
    if top <= 1e-9:
        return nothing
    j, i = divmod(int(np.argmax(gain.T.ravel() >= top - 1e-9)), len(gain))
    cut = (x[i, j] + x[i + 1, j]) / 2
    return gain[i, j], j, cut, -GL[i, j] / (HL[i, j] + lam), -GR[i, j] / (HR[i, j] + lam)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d = int(data[at]), int(data[at + 1])
        lam, gamma, min_h = (float(x) for x in data[at + 2:at + 5])
        at += 5
        g = np.array(data[at:at + n], dtype=np.float64)
        h = np.array(data[at + n:at + 2 * n], dtype=np.float64)
        at += 2 * n
        X = np.array(data[at:at + n * d], dtype=np.float64).reshape(n, d)
        at += n * d
        print("%.6f %d %.6f %.6f %.6f" % best_cut(X, g, h, lam, gamma, min_h))


main()

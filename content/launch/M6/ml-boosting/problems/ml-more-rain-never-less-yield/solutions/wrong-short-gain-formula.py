import sys
import numpy as np


def rising_tree(x, g, h, up, lam, gamma, depth, new_x):
    answer = np.zeros(len(new_x))
    leaves = 0

    def fit(G, H, lo, hi):
        w = np.clip(-G / (H + lam), lo, hi)
        return w, G * w + 0.5 * (H + lam) * w * w

    todo = [(np.arange(len(x)), np.arange(len(new_x)), 0, -np.inf, np.inf)]
    while todo:
        rows, asked, level, lo, hi = todo.pop()
        G, H = g[rows].sum(), h[rows].sum()
        value, loss = fit(G, H, lo, hi)
        found = False
        if level < depth and len(rows) > 1:
            order = np.argsort(x[rows], axis=0, kind="stable")
            xs = np.take_along_axis(x[rows], order, axis=0)
            GL = np.cumsum(g[rows][order], axis=0)[:-1]
            HL = np.cumsum(h[rows][order], axis=0)[:-1]
            wl, ll = fit(GL, HL, lo, hi)
            wr, lr = fit(G - GL, H - HL, lo, hi)
            fine = (xs[1:] > xs[:-1]) & ((up == 0) | (wl <= wr))
            free = 0.5 * (GL**2 / (HL + lam) + (G - GL) ** 2 / (H - HL + lam) - G * G / (H + lam))
            gain = np.where(fine, free, -np.inf).T
            top = gain.max()
            found = top > gamma + 1e-9
        if not found:
            answer[asked] = value
            leaves += 1
            continue
        j, i = np.unravel_index(np.argmax(gain >= top - 1e-9), gain.shape)
        cut = (xs[i, j] + xs[i + 1, j]) / 2
        wall_l, wall_r = hi, lo
        if up[j]:
            wall_l = wall_r = (wl[i, j] + wr[i, j]) / 2
        side, new_side = x[rows, j] <= cut, new_x[asked, j] <= cut
        todo.append((rows[side], asked[new_side], level + 1, lo, wall_l))
        todo.append((rows[~side], asked[~new_side], level + 1, wall_r, hi))
    return leaves, answer


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.float64)
    at = 1
    for _ in range(int(data[0])):
        n, d, q = (int(v) for v in data[at:at + 3])
        lam, gamma, depth = float(data[at + 3]), float(data[at + 4]), int(data[at + 5])
        at += 6
        up = data[at:at + d].astype(np.int64)
        at += d
        table = data[at:at + n * (d + 2)].reshape(n, d + 2).astype(np.int64)
        at += n * (d + 2)
        new_x = data[at:at + q * d].reshape(q, d).astype(np.int64)
        at += q * d
        leaves, answer = rising_tree(table[:, :d], table[:, d], table[:, d + 1], up, lam, gamma, depth, new_x)
        print(leaves)
        print(" ".join("%.6f" % v for v in answer))


main()

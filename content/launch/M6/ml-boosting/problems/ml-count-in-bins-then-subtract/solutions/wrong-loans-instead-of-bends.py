import sys
import numpy as np


def two_best_cuts(table, bins, g, h, lam, low):
    d, B, _ = table.shape
    place = (bins + np.arange(d) * B).ravel()
    small = np.empty((d, B, 3))
    for k, values in enumerate((g, h, np.ones(len(g)))):
        small[:, :, k] = np.bincount(place, weights=np.repeat(values, d), minlength=d * B).reshape(d, B)
    large = table - small

    def best(child):
        child = child[:, :, [0, 2, 2]]
        G, H, size = child[0].sum(axis=0)
        left = np.cumsum(child, axis=1)[:, :-1]
        GL, HL, NL = left[:, :, 0], left[:, :, 1], left[:, :, 2]
        ok = (NL >= low) & (size - NL >= low)
        HL = np.where(ok, HL, 1.0)
        HR = np.where(ok, H - HL, 1.0)
        gain = GL ** 2 / (HL + lam) + (G - GL) ** 2 / (HR + lam) - G ** 2 / (H + lam)
        gain = np.where(ok, gain, -np.inf).ravel()
        top = gain.max()
        if top <= 1e-9:
            return 0.0, -1, -1
        at = int(np.argmax(gain >= top - 1e-9))
        return gain[at], at // (B - 1), at % (B - 1)

    return best(small), best(large)


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        m, d, B, lam, low = (int(x) for x in data[at:at + 5])
        at += 5
        table = data[at:at + 3 * d * B].reshape(d, B, 3).copy()
        at += 3 * d * B
        rows = data[at:at + m * (d + 2)].reshape(m, d + 2)
        at += m * (d + 2)
        for cut in two_best_cuts(table, rows[:, 2:].copy(), rows[:, 0].copy(), rows[:, 1].copy(), lam, low):
            print("%.6f %d %d" % tuple(cut))


main()

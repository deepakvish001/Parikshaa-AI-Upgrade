import sys
import numpy as np


def suspicion(rows, bad, later):
    n, d = rows.shape
    ladder = np.sort(rows, axis=0)

    def features(table):
        u = np.empty(table.shape)
        for j in range(d):
            low = np.searchsorted(ladder[:, j], table[:, j], side="left")
            high = np.searchsorted(ladder[:, j], table[:, j], side="right")
            u[:, j] = (low + high) / (2 * n) - 0.5
        return np.concatenate((u, u * u), axis=1)

    a, b = features(rows), features(later)
    gap = a[bad == 1][:, :d].mean(axis=0) - a[bad == 0][:, :d].mean(axis=0)
    j = int(np.argmax(np.abs(gap)))
    return np.sign(gap[j]) * b[:, j]
    mean, spread = a.mean(axis=0), a.std(axis=0)
    spread[spread < 1e-9] = 1.0
    a, b = (a - mean) / spread, (b - mean) / spread
    system = a.T @ a + 0.02 * n * np.eye(2 * d)
    return b @ np.linalg.solve(system, a.T @ (bad - bad.mean()))


def main():
    lines = sys.stdin.read().strip().split("\n")
    at = 1

    def table(count):
        nonlocal at
        block = np.array(" ".join(lines[at:at + count]).split(), dtype=np.float64).reshape(count, -1)
        at += count
        return block

    for _ in range(int(lines[0])):
        _, _, d, n, m, _, _ = map(int, lines[at].split())
        at += 1
        old = table(n)
        later = table(m)
        out = suspicion(old[:, :d].copy(), old[:, d].astype(np.int64), later)
        print(" ".join("%.6f" % s for s in np.asarray(out).ravel()))


main()

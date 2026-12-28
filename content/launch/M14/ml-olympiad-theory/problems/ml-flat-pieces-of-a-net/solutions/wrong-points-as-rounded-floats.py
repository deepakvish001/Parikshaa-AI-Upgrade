import sys
import numpy as np


def flat_pieces(w, b, c):
    rows = np.column_stack((w, b))[(w != 0).any(axis=1)]
    c = c[(w != 0).any(axis=1)]
    if len(rows) == 0:
        return 0, 0, 1
    scale = np.gcd.reduce(rows, axis=1)
    lead = np.where(rows[:, 0] != 0, rows[:, 0], rows[:, 1])
    lines, which = np.unique(rows // (scale * np.sign(lead))[:, None], axis=0, return_inverse=True)
    jump = np.zeros(len(lines), dtype=np.int64)
    np.add.at(jump, which.reshape(-1), c * scale)
    lines = lines[jump != 0]
    count = len(lines)
    i, j = np.triu_indices(count, 1)
    u, v, k = lines.T
    d = u[i] * v[j] - u[j] * v[i]
    meet = d != 0
    i, j, d = i[meet], j[meet], d[meet]
    x = (v[i] * k[j] - v[j] * k[i]) * np.sign(d)
    y = (k[i] * u[j] - k[j] * u[i]) * np.sign(d)
    d = np.abs(d)
    g = np.gcd(np.gcd(x, y), d)
    x, y, d = x // g, y // g, d // g
    base = 1000003
    key = ((x + 500001) * base + (y + 500001)) * base + d
    _, pairs = np.unique(np.round(x / d, 5) + 1j * np.round(y / d, 5), return_counts=True)
    through = np.rint((1 + np.sqrt(1 + 8 * pairs)) / 2).astype(np.int64)
    return count, len(pairs), 1 + count + int((through - 1).sum())


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        units = data[at + 1:at + 1 + 4 * n].reshape(n, 4)
        at += 1 + 4 * n
        print(*(int(v) for v in flat_pieces(units[:, :2].copy(), units[:, 2].copy(), units[:, 3].copy())))


main()

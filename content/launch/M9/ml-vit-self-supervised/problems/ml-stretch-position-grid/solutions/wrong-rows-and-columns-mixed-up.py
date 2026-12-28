import sys
import numpy as np


def places(old, new):
    u = (np.arange(new) + 0.5) * old / new - 0.5
    u = np.clip(u, 0, old - 1)
    low = np.floor(u).astype(np.int64)
    return low, np.minimum(low + 1, old - 1), u - low


def stretch_positions(table, old, new):
    grid = table[1:].reshape(old[1], old[0], -1).transpose(1, 0, 2)
    a, a2, f = places(old[0], new[0])
    b, b2, g = places(old[1], new[1])
    f = f[:, None, None]
    g = g[None, :, None]
    rows = (1 - f) * grid[a] + f * grid[a2]
    out = (1 - g) * rows[:, b] + g * rows[:, b2]
    return np.vstack([table[:1], out.reshape(-1, table.shape[1])])


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []
    for _ in range(int(data[0])):
        gh, gw, nh, nw, D = [int(x) for x in data[at:at + 5]]
        at += 5
        size = (1 + gh * gw) * D
        table = np.array(data[at:at + size], dtype=np.float64).reshape(-1, D)
        at += size
        for row in np.asarray(stretch_positions(table, (gh, gw), (nh, nw))).tolist():
            out.append(" ".join("%.6f" % x for x in row))
    print("\n".join(out))


main()

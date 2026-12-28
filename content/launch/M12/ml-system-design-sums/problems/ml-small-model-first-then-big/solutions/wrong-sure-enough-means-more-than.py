import sys
import numpy as np


def cheapest_cascade(small, big, slice_of, conf, small_ok, big_ok, target):
    G, n = len(small), len(conf)
    far = np.int64(1) << 60
    options = []
    for g in range(G):
        mine = np.flatnonzero(slice_of == g)
        mine = mine[np.argsort(conf[mine], kind="stable")]
        size = len(mine)
        lines, asked = np.unique(conf[mine], return_index=True)
        asked = np.append(asked[1:], size) if size else asked
        by_big = np.concatenate(([0], np.cumsum(big_ok[mine])))
        by_small = np.concatenate(([0], np.cumsum(small_ok[mine])))
        right = by_big[asked] + by_small[-1] - by_small[asked]
        cost = small[g] * size + big[g] * asked
        lines = np.append(lines, 2.0)
        right = np.append(right, by_big[-1])
        cost = np.append(cost, big[g] * size)
        options.append((lines, right, cost))
    table = [None] * G + [np.full(n + 1, far)]
    table[G][0] = 0
    for g in range(G - 1, -1, -1):
        now = np.full(n + 1, far)
        for r, c in zip(options[g][1].tolist(), options[g][2].tolist()):
            np.minimum(now[r:], table[g + 1][:n + 1 - r] + c, out=now[r:])
        table[g] = np.minimum(now, far)
    need = (target * n + 99) // 100
    cheapest = table[0][need:].min()
    if cheapest >= far:
        return None
    right = int(np.flatnonzero(table[0] == cheapest)[-1])
    left, lines = right, []
    for g in range(G):
        for x, r, c in zip(*options[g]):
            if r <= left and table[g + 1][left - r] < far and table[g + 1][left - r] + c == table[g][left]:
                lines.append(float(x))
                left -= int(r)
                break
    return int(cheapest), right, lines


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        G, n, target = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        parts = []
        for size, kind in ((G, np.int64), (G, np.int64), (n, np.int64), (n, np.float64), (n, np.int64), (n, np.int64)):
            parts.append(np.array(data[at:at + size], dtype=kind))
            at += size
        got = cheapest_cascade(*parts, target)
        if got is None:
            print(-1)
        else:
            print(got[0], got[1], *["%.3f" % x for x in got[2]])


main()

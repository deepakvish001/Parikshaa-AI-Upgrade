import sys
import numpy as np


def camera_map(truths, found, scores, classes, lines, mode):
    L = len(lines)
    table = np.full((classes, L), -1.0)
    for c in range(classes):
        mine = truths[truths[:, 1] == c]
        good = int((mine[:, 2] == 0).sum())
        if good == 0:
            continue
        rooms = {}
        for p in np.unique(mine[:, 0]):
            v = mine[mine[:, 0] == p]
            rooms[int(p)] = (v[:, 3:], v[:, 2] == 1, np.zeros((L, len(v)), dtype=bool))
        idx = np.flatnonzero(found[:, 1] == c)
        idx = idx[np.argsort(-scores[idx], kind="stable")]
        mark = np.zeros((L, len(idx)), dtype=np.int64)
        for k, d in enumerate(idx):
            room = rooms.get(int(found[d, 0]))
            if room is None:
                continue
            v, hard, taken = room
            b = found[d, 2:]
            w = np.maximum(np.minimum(v[:, 2], b[2]) - np.maximum(v[:, 0], b[0]), 0)
            h = np.maximum(np.minimum(v[:, 3], b[3]) - np.maximum(v[:, 1], b[1]), 0)
            area = (v[:, 2] - v[:, 0]) * (v[:, 3] - v[:, 1]) + (b[2] - b[0]) * (b[3] - b[1])
            o = w * h / (area - w * h)
            near = o >= lines[:, None]
            top = np.arange(len(o)) == int(np.argmax(np.where(hard, -1.0, o)))
            value = np.where(near & ~hard & ~taken & top, o, -1.0)
            j = value.argmax(axis=1)
            hit = value[np.arange(L), j] >= 0
            taken[hit, j[hit]] = True
            mark[:, k] = np.where(hit, 1, np.where((near & hard).any(axis=1), -1, 0))
        for l in range(L):
            m = mark[l][mark[l] >= 0]
            right = np.cumsum(m)
            q = right / np.arange(1, len(m) + 1)
            q = np.maximum.accumulate(q[::-1])[::-1]
            if mode == "area":
                table[c, l] = q[m == 1].sum() / good
            else:
                at = np.searchsorted(100 * right, np.arange(101) * good, side="left")
                table[c, l] = np.append(q, 0.0)[at].sum() / 101
    rows = table[table[:, 0] >= 0]
    return table, rows.mean() if rows.size else 0.0


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        nt, nd, classes, nl = (int(v) for v in data[at:at + 4])
        mode = data[at + 4]
        at += 5
        lines = np.array(data[at:at + nl], dtype=np.float64)
        at += nl
        truths = np.array(data[at:at + 7 * nt], dtype=np.int64).reshape(nt, 7)
        at += 7 * nt
        raw = np.array(data[at:at + 7 * nd], dtype=np.float64).reshape(nd, 7)
        at += 7 * nd
        table, mean = camera_map(truths, raw[:, :6].astype(np.int64), raw[:, 6].copy(), classes, lines, mode)
        for row in table:
            print(" ".join("%.8f" % v for v in row))
        print("%.8f" % mean)


main()

import sys
import numpy as np


def follow_cars(photos, line, max_age, min_hits):
    ids = np.zeros(0, dtype=np.int64)
    hits, missed = ids.copy(), ids.copy()
    last = np.zeros((0, 4))
    made = 0
    told = []
    for boxes in photos:
        lo = np.maximum(last[:, None, :2], boxes[None, :, :2])
        hi = np.minimum(last[:, None, 2:], boxes[None, :, 2:])
        side = np.maximum(hi - lo, 0)
        common = side[..., 0] * side[..., 1]
        a = (last[:, 2] - last[:, 0]) * (last[:, 3] - last[:, 1])
        b = (boxes[:, 2] - boxes[:, 0]) * (boxes[:, 3] - boxes[:, 1])
        table = common / (a[:, None] + b[None, :] - common)
        owner = np.full(len(boxes), -1)
        missed = missed + 1
        last = last.copy()
        while table.size:
            good = np.flatnonzero(table.max(axis=1) >= line)
            if len(good) == 0:
                break
            i = good[0]
            j = int(np.argmax(table[i]))
            table[i, :] = -1
            table[:, j] = -1
            owner[j] = ids[i]
            last[i] = boxes[j]
            hits[i] += 1
            missed[i] = 0
        stay = missed <= max_age
        new = np.flatnonzero(owner < 0)
        fresh = made + 1 + np.arange(len(new))
        made += len(new)
        owner[new] = fresh
        ids = np.concatenate((ids[stay], fresh))
        hits = np.concatenate((hits[stay], np.ones(len(new), dtype=np.int64)))
        missed = np.concatenate((missed[stay], np.zeros(len(new), dtype=np.int64)))
        last = np.concatenate((last[stay], boxes[new]))
        sure = hits[np.searchsorted(ids, owner)] >= min_hits if len(owner) else np.zeros(0, dtype=bool)
        told.append(np.where(sure, owner, 0))
    return told


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        f, line, max_age, min_hits = int(data[at]), float(data[at + 1]), int(data[at + 2]), int(data[at + 3])
        at += 4
        photos = []
        for _ in range(f):
            m = int(data[at])
            at += 1
            photos.append(np.array(data[at:at + 4 * m], dtype=np.int64).reshape(m, 4))
            at += 4 * m
        for row in follow_cars(photos, line, max_age, min_hits):
            print(" ".join(str(int(v)) for v in row) if len(row) else "-")


main()

import sys
import numpy as np


def count_lamps(photo, level):
    rows, cols = photo.shape
    wide = cols + 2
    lit = np.pad(photo >= level, 1)
    starts = np.flatnonzero(lit).tolist()
    left = bytearray(lit.astype(np.uint8).tobytes())
    around = (-wide - 1, -wide, -wide + 1, -1, 1, wide - 1, wide, wide + 1)
    count, best = 0, []
    for s in starts:
        if not left[s]:
            continue
        count += 1
        left[s] = 0
        lamp = [s]
        for p in lamp:
            for step in around:
                if left[p + step]:
                    left[p + step] = 0
                    lamp.append(p + step)
        if len(lamp) > len(best):
            best = lamp
    if count == 0:
        return 0, 0, -1.0, -1.0
    wide = cols
    left = bytearray(np.pad(photo >= level, ((1, 2), (0, 0))).astype(np.uint8).tobytes())
    starts = [p for p in range(len(left)) if left[p]]
    around = (-wide - 1, -wide, -wide + 1, -1, 1, wide - 1, wide, wide + 1)
    count, best = 0, []
    for s in starts:
        if not left[s]:
            continue
        count += 1
        left[s] = 0
        lamp = [s]
        for p in lamp:
            for step in around:
                if left[p + step]:
                    left[p + step] = 0
                    lamp.append(p + step)
        if len(lamp) > len(best):
            best = lamp
    r, c = np.divmod(np.array(best), wide)
    r = r - 1
    v = photo[r, c]
    return count, len(best), (v * r).sum() / v.sum(), (v * c).sum() / v.sum()


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        rows, cols, level = (int(v) for v in data[at:at + 3])
        at += 3
        photo = data[at:at + rows * cols].reshape(rows, cols)
        at += rows * cols
        print("%d %d %.6f %.6f" % tuple(count_lamps(photo, level)))


main()

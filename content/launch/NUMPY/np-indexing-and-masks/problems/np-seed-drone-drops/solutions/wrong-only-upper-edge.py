import sys
import numpy as np


def sow_report(h, w, row, col, seeds, need):
    grid = np.zeros((h, w), dtype=np.int64)
    r = np.where(row >= h, h - 1, np.where(row < -h, 0, row))
    c = np.where(col >= w, w - 1, np.where(col < -w, 0, col))
    np.add.at(grid, (r, c), seeds)
    thin = np.stack(np.nonzero(grid < need), axis=1)
    return grid, thin


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    pos = 1
    for _ in range(int(data[0])):
        h, w, k, need = data[pos:pos + 4].tolist()
        pos += 4
        row = data[pos:pos + k].copy()
        pos += k
        col = data[pos:pos + k].copy()
        pos += k
        seeds = data[pos:pos + k].copy()
        pos += k
        keep = row.copy(), col.copy(), seeds.copy()
        grid, thin = sow_report(h, w, row, col, seeds, need)
        if not all(np.array_equal(a, b) for a, b in zip((row, col, seeds), keep)):
            print("input changed")
            continue
        for line in np.asarray(grid).tolist():
            print(*line)
        print(len(thin))
        for a, b in np.asarray(thin).tolist():
            print(a, b)


main()

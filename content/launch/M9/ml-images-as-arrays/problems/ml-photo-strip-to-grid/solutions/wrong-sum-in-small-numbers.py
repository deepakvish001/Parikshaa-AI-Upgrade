import sys
import numpy as np


def strip_to_grid(strip, H, W):
    C = len(strip) // (H * W)
    grid = strip.reshape(H, W, C)
    return grid, grid.sum(axis=(0, 1), dtype=np.uint8) / (H * W)


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        H, W, m, row, col = (int(x) for x in data[at:at + 5])
        at += 5
        strip = data[at:at + m].astype(np.uint8)
        at += m
        grid, means = strip_to_grid(strip, H, W)
        print(*grid.shape)
        print(" ".join("%.6f" % x for x in means))
        print(" ".join("%d" % x for x in grid[row, col]))


main()

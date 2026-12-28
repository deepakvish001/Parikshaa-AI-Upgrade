import sys
import math


def look(grid, y, x):
    rows, cols = len(grid), len(grid[0])
    y = min(max(y - 0.5, 0.0), rows - 1.0)
    x = min(max(x - 0.5, 0.0), cols - 1.0)
    r, c = int(y), int(x)
    total = 0.0
    for dr, wr in ((0, 1 - (y - r)), (1, y - r)):
        for dc, wc in ((0, 1 - (x - c)), (1, x - c)):
            if wr * wc > 0:
                total += wr * wc * grid[r + dr][c + dc]
    return total


def one_bin(grid, box, stride, oh, ow, s, i, j):
    x1, y1, x2, y2 = (v / stride for v in box)
    top, left = math.floor(y1), math.floor(x1)
    h, w = math.ceil(y2) - top, math.ceil(x2) - left
    best = None
    for r in range(h):
        for c in range(w):
            if r + 1 > i * h / oh and r < (i + 1) * h / oh and c + 1 > j * w / ow and c < (j + 1) * w / ow:
                v = grid[top + r][left + c]
                best = v if best is None or v > best else best
    total = 0.0
    for a in range(s):
        for b in range(s):
            y = y1 + (y2 - y1) * (i + (a + 0.5) / s) / oh
            x = x1 + (x2 - x1) * (j + (b + 0.5) / s) / ow
            total += look(grid, y, x)
    return best, total / (s * s)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        c, h, w, r, stride, oh, ow, s = (int(v) for v in data[at:at + 8])
        at += 8
        fmap = []
        for _ in range(c):
            grid = []
            for _ in range(h):
                grid.append([float(v) for v in data[at:at + w]])
                at += w
            fmap.append(grid)
        for _ in range(r):
            box = [float(v) for v in data[at:at + 4]]
            at += 4
            for grid in fmap:
                both = [one_bin(grid, box, stride, oh, ow, s, i, j) for i in range(oh) for j in range(ow)]
                print(" ".join("%.8f" % v[0] for v in both))
                print(" ".join("%.8f" % v[1] for v in both))


main()

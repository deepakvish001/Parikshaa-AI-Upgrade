import sys
import numpy as np


def border_points(rows, sick, k, pick, gap):
    pass


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, d, k, m = (int(v) for v in data[at:at + 4])
        at += 4
        table = data[at:at + n * (d + 1)].reshape(n, d + 1)
        at += n * (d + 1)
        pick = data[at:at + m].copy()
        gap = data[at + m:at + 2 * m].copy()
        at += 2 * m
        seeds, made = border_points(table[:, :d].copy(), table[:, d].copy(), k, pick, gap)
        print(*([len(seeds)] + [int(s) for s in seeds]))
        for row in made:
            print(" ".join("%.6f" % (v + 0.0) for v in row))


main()

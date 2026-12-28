import sys
import numpy as np


def split_the_load(a, b, sizes, row_speed, col_speed, row_start, col_start, add):
    r, c = 1 / row_speed, 1 / col_speed
    along, down = (b - 1) / b, (a - 1) / a
    slope_r = np.array([along * (r + add), down / b * (2 * c + add), along * r])
    slope_c = np.array([down * (c + add), along / a * (2 * r + add), down * c])
    start_r = np.array([(b - 1) * row_start, 2 * (a - 1) * col_start, (b - 1) * row_start])
    start_c = np.array([(a - 1) * col_start, 2 * (b - 1) * row_start, (a - 1) * col_start])
    V = sizes[:, None]
    level = (slope_c * V + start_c - start_r) / ((slope_r + slope_c) * V)
    level = np.clip(level, 0, 1)
    x = level[:, :, None]
    both = np.maximum(slope_r * V[:, None] * x + start_r, slope_c * V[:, None] * (1 - x) + start_c).sum(axis=2)
    all_c = np.maximum(sizes[:, None] * slope_c + start_c, start_r).sum(axis=1)
    all_r = np.maximum(sizes[:, None] * slope_r + start_r, start_c).sum(axis=1)
    times = np.column_stack((all_c, both, all_r))
    shares = np.column_stack((np.zeros(len(sizes)), level, np.ones(len(sizes))))
    least = times.min(axis=1)
    shares = np.where(times <= least[:, None] * (1 + 1e-9), shares, 2.0)
    return shares.min(axis=1), least


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        a, b, q = [int(x) for x in data[at:at + 3]]
        belts = [float(x) for x in data[at + 3:at + 8]]
        at += 8
        sizes = np.array(data[at:at + q], dtype=np.float64)
        at += q
        shares, times = split_the_load(a, b, sizes, *belts)
        print("\n".join("%.9f %.9f" % (x, s) for x, s in zip(shares.tolist(), times.tolist())))


main()

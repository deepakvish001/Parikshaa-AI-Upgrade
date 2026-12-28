import sys
import numpy as np


def why_stop(depth, rows, left_rows, mix, left_mix, right_mix, total, max_depth, min_rows, min_part, min_fall):
    right_rows = rows - left_rows
    after = left_rows / rows * left_mix + right_rows / rows * right_mix
    fall = rows / total * (mix - after)
    rules = [
        mix == 0,
        depth >= max_depth,
        rows < min_rows,
        np.minimum(left_rows, right_rows) < min_part,
        fall < min_fall - 1e-9,
    ]
    return np.select(rules[::-1], [5, 4, 3, 2, 1], default=0), fall


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        m, total, max_depth, min_rows, min_part = (int(v) for v in data[at:at + 5])
        min_fall = float(data[at + 5])
        at += 6
        piles = np.array(data[at:at + 6 * m], dtype=np.float64).reshape(m, 6)
        at += 6 * m
        depth, rows, left_rows = (piles[:, c].astype(np.int64) for c in range(3))
        mix, left_mix, right_mix = (piles[:, c].copy() for c in range(3, 6))
        why, fall = why_stop(depth, rows, left_rows, mix, left_mix, right_mix, total, max_depth, min_rows, min_part, min_fall)
        print("\n".join("%d %.6f" % (w, f) for w, f in zip(why.tolist(), fall.tolist())))


main()

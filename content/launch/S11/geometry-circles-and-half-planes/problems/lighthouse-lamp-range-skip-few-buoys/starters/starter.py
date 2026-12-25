import math
import random


def circle_of(xs, ys):
    # Smallest circle of points already in random order: centre, radius squared, rim indexes.
    cx, cy, r2, rim = xs[0], ys[0], 0.0, (0,)
    for i in range(1, len(xs)):
        px, py = xs[i], ys[i]
        if (px - cx) * (px - cx) + (py - cy) * (py - cy) <= r2 * 1.0000000001 + 1e-7:
            continue
        cx, cy, r2, rim = px, py, 0.0, (i,)
        for j in range(i):
            qx, qy = xs[j], ys[j]
            if (qx - cx) * (qx - cx) + (qy - cy) * (qy - cy) <= r2 * 1.0000000001 + 1e-7:
                continue
            bx, by = qx - px, qy - py
            cx, cy, rim = px + bx / 2, py + by / 2, (i, j)
            r2 = (bx * bx + by * by) / 4
            for t in range(j):
                sx, sy = xs[t], ys[t]
                if (sx - cx) * (sx - cx) + (sy - cy) * (sy - cy) <= r2 * 1.0000000001 + 1e-7:
                    continue
                dx, dy = sx - px, sy - py
                d = 2 * (bx * dy - by * dx)
                if d == 0:
                    continue
                b2, c2 = bx * bx + by * by, dx * dx + dy * dy
                ux, uy = (dy * b2 - by * c2) / d, (bx * c2 - dx * b2) / d
                cx, cy, r2, rim = px + ux, py + uy, ux * ux + uy * uy, (i, j, t)
    return r2, rim


def smallest_range(k, buoys):
    # k: buoys that may stay dark; buoys: list of (x, y). Return the smallest range.
    # TODO: your code here
    return 0.0


def main():
    # read the input, solve, print
    pass


main()

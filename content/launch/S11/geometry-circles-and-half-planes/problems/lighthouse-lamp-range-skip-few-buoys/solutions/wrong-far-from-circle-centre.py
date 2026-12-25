import sys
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
    pts = random.Random(2025).sample(buoys, len(buoys))
    best = float("inf")

    def search(xs, ys, left):
        nonlocal best
        r2, rim = circle_of(xs, ys)
        best = min(best, r2)  # viz: circle
        if left:
            # Move the rim buoys to the front, so that the next circles are found early.
            ax, ay = xs[:], ys[:]
            for pos, t in enumerate(sorted(rim)):
                ax[pos], ax[t], ay[pos], ay[t] = ax[t], ax[pos], ay[t], ay[pos]
            for s in range(len(rim)):
                search(ax[:s] + ax[s + 1:], ay[:s] + ay[s + 1:], left - 1)  # viz: skip

    xs, ys = [p[0] for p in pts], [p[1] for p in pts]
    lo_x, hi_x, lo_y, hi_y = min(xs), max(xs), min(ys), max(ys)
    mx, my = sum(xs) / len(xs), sum(ys) / len(ys)
    kept = sorted(pts, key=lambda p: (p[0] - mx) ** 2 + (p[1] - my) ** 2)[: len(pts) - k]
    random.shuffle(kept)
    search([p[0] for p in kept], [p[1] for p in kept], 0)
    return math.sqrt(best)


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    buoys = [(int(data[2 + 2 * i]), int(data[3 + 2 * i])) for i in range(n)]
    print("%.9f" % smallest_range(k, buoys))


main()

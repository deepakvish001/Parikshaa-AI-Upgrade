import sys
import math


def chain(points):
    out = []
    for p in points:
        while len(out) > 1 and (out[-1][0] - out[-2][0]) * (p[1] - out[-2][1]) - (out[-1][1] - out[-2][1]) * (p[0] - out[-2][0]) <= 0:
            out.pop()
        out.append(p)
    return out[:-1]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    pts = list(zip(data[2:2 * n + 2:2], data[3:2 * n + 2:2]))
    for k in range(q):
        l, r = data[2 + 2 * n + 2 * k], data[3 + 2 * n + 2 * k]
        s = sorted(set(pts[l - 1:r]))
        hull = chain(s) + chain(s[::-1]) if len(s) > 1 else s
        inside = len(hull) > 2
        best = math.inf
        for i, (ax, ay) in enumerate(hull):
            bx, by = hull[(i + 1) % len(hull)]
            if ax * by - ay * bx < 0:
                inside = False
            dx, dy = bx - ax, by - ay
            length = dx * dx + dy * dy
            t = max(0.0, min(1.0, -(ax * dx + ay * dy) / length)) if length else 0.0
            best = min(best, math.hypot(ax + t * dx, ay + t * dy))
        print("%.9f" % (0.0 if inside else 2 * best))


main()

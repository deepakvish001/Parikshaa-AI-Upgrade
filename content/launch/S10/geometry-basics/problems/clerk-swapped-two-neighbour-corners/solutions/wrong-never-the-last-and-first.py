import sys


def cross(ax, ay, bx, by, cx, cy):
    return (bx - ax) * (cy - ay) - (by - ay) * (cx - ax)


def within(ax, ay, bx, by, px, py):
    # for a point already known to be on the line
    return min(ax, bx) <= px <= max(ax, bx) and min(ay, by) <= py <= max(ay, by)


def bad_pair(x, y):
    # the first two sides that meet where they should not, or None
    n = len(x)
    sides = []
    for i in range(n):
        ax, ay, bx, by = x[i], y[i], x[(i + 1) % n], y[(i + 1) % n]
        sides.append((ax, ay, bx, by, min(ax, bx), max(ax, bx), min(ay, by), max(ay, by)))
    for i in range(n):
        ax, ay, bx, by, lx, hx, ly, hy = sides[i]
        cx, cy = x[(i + 2) % n], y[(i + 2) % n]  # viz: side
        if cross(ax, ay, bx, by, cx, cy) == 0 and (ax - bx) * (cx - bx) + (ay - by) * (cy - by) > 0:
            return i, (i + 1) % n
        for j in range(i + 2, n - (i == 0)):
            px, py, qx, qy, lu, hu, lv, hv = sides[j]
            if lu > hx or hu < lx or lv > hy or hv < ly:
                continue
            first = cross(ax, ay, bx, by, px, py)
            second = cross(ax, ay, bx, by, qx, qy)
            if first * second > 0:
                continue
            third = cross(px, py, qx, qy, ax, ay)
            fourth = cross(px, py, qx, qy, bx, by)
            if third * fourth > 0:
                continue
            return i, j
    return None


def swapped_pair(x, y):
    # Corner i of the list is (x[i], y[i]). Return 0, k or -1.
    n = len(x)
    found = bad_pair(x, y)
    if found is None:
        return 0
    near = sorted({(side + step) % n for side in found for step in (-1, 0, 1)})
    for k in [v for v in near if v + 1 < n]:
        a, b = list(x), list(y)
        other = (k + 1) % n
        a[k], a[other] = a[other], a[k]
        b[k], b[other] = b[other], b[k]
        if bad_pair(a, b) is None:
            return k + 1
    return -1


def main():
    d = list(map(int, sys.stdin.read().split()))
    print(swapped_pair(d[1::2], d[2::2]))


main()

import sys
import random


def fits(points, radius):
    # Is the smallest circle around the points at most `radius`? Exact integers.
    pts = random.sample(points, len(points))
    ax, ay = pts[0]
    d, ux, uy = 1, 0, 0
    for i in range(1, len(pts)):
        px, py = pts[i]
        qx, qy = px - ax, py - ay
        if d * (qx * qx + qy * qy) <= 2 * (qx * ux + qy * uy):
            continue
        ax, ay = px, py
        d, ux, uy = 1, 0, 0
        for j in range(i):
            sx, sy = pts[j]
            bx, by = sx - px, sy - py
            if d * (bx * bx + by * by) <= 2 * (bx * ux + by * uy):
                continue
            d, ux, uy = 2, bx, by
            b2 = bx * bx + by * by
            for k in range(j):
                tx, ty = pts[k]
                cx, cy = tx - px, ty - py
                if d * (cx * cx + cy * cy) <= 2 * (cx * ux + cy * uy):
                    continue
                c2 = cx * cx + cy * cy
                d = 2 * (bx * cy - by * cx)
                ux, uy = cy * b2 - by * c2, bx * c2 - cx * b2
                if d < 0:
                    d, ux, uy = -d, -ux, -uy
        if ux * ux + uy * uy > radius * radius * d * d:
            return False
    return True


def fits(points, radius):
    xs = list(set(points))[:400]
    return all((a - c) ** 2 + (b - d) ** 2 <= 4 * radius * radius for a, b in xs for c, d in xs)


def fewest_stations(radius, pegs):
    # pegs: list of (x, y) in order; radius: the range. Return the number of stations.
    n = len(pegs)
    start = stations = 0
    while start < n:
        end = start + 1
        step = 1
        while end + step <= n and fits(pegs[start:end + step], radius):
            end += step  # viz: grow
            step *= 2
        step //= 2
        while step:
            if end + step <= n and fits(pegs[start:end + step], radius):
                end += step  # viz: fine
            step //= 2
        stations += 1  # viz: group
        start = end
    return stations


def main():
    data = sys.stdin.read().split()
    n, radius = int(data[0]), int(data[1])
    pegs = [(int(data[2 + 2 * i]), int(data[3 + 2 * i])) for i in range(n)]
    print(fewest_stations(radius, pegs))


main()

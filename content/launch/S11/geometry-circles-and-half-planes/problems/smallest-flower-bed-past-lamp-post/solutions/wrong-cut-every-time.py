import sys
import math


def part(points, angle):
    ux, uy = math.cos(angle), math.sin(angle)
    kept = []
    m = len(points)
    for k in range(m):
        ax, ay = points[k]
        bx, by = points[(k + 1) % m]
        sa = ux * ay - uy * ax
        sb = ux * by - uy * bx
        if sa >= 0:
            kept.append((ax, ay))
        if (sa > 0 > sb) or (sa < 0 < sb):
            t = sa / (sa - sb)
            kept.append((ax + (bx - ax) * t, ay + (by - ay) * t))
    total = 0.0
    for k in range(len(kept)):
        ax, ay = kept[k]
        bx, by = kept[(k + 1) % len(kept)]
        total += ax * by - ay * bx
    return total / 2


def main():
    data = sys.stdin.read().split()
    n, px, py = int(data[0]), int(data[1]), int(data[2])
    points = [(int(data[3 + 2 * i]) - px, int(data[4 + 2 * i]) - py) for i in range(n)]
    angles = []
    for x, y in points:
        a = math.atan2(y, x)
        angles.append(a % (2 * math.pi))
        angles.append((a + math.pi) % (2 * math.pi))
    angles.sort()
    angles.append(angles[0] + 2 * math.pi)
    best = float("inf")
    for low, high in zip(angles, angles[1:]):
        step = (high - low) / 24
        values = [part(points, low + step * k) for k in range(25)]
        k = values.index(min(values))
        left = low + step * max(k - 1, 0)
        right = low + step * min(k + 1, 24)
        for _ in range(50):
            one = left + (right - left) / 3
            two = right - (right - left) / 3
            if part(points, one) < part(points, two):
                right = two
            else:
                left = one
        best = min(best, values[k], part(points, left))
    print("%.9f" % best)


main()

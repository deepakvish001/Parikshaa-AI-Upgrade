import sys
from math import gcd


def count_triangles(points):
    # points is a list of (x, y). Return the number of triples with positive area.
    weight = {}
    for p in points:
        weight[p] = weight.get(p, 0) + 1
    spots = sorted(weight.items())
    n = len(points)
    bad, later = 0, n
    for i, ((ax, ay), w) in enumerate(spots):
        later -= w
        bad += w * (w - 1) * (w - 2) // 6 + w * (w - 1) // 2 * later
        same = {}
        for j in range(i + 1, len(spots)):
            (bx, by), u = spots[j]
            dx, dy = bx - ax, by - ay
            g = gcd(dx, dy)
            key = dx // g * 100003 + dy // g
            before = same.get(key, 0)
            bad += w * (before * u + u * (u - 1) // 2)  # viz: pair
            same[key] = before + u
    return n * (n - 1) * (n - 2) // 6 - bad


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    points = [(data[1 + 2 * i], data[2 + 2 * i]) for i in range(data[0])]
    print(count_triangles(points))


main()

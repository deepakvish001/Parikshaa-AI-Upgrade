import sys
from math import gcd


def blocked_pairs(n, fx, fy, pts):
    # pts is a list of (x, y). Return the number of blocked pairs.
    seen = {}
    total = 0
    for i, (x, y) in enumerate(pts):
        dx, dy = x - fx, y - fy
        g = gcd(dx, dy)
        dx, dy = dx // g, dy // g
        if dx < 0 or (dx == 0 and dy < 0):
            dx, dy = -dx, -dy
        total += seen.get((dx, dy), 0)
        seen[(dx, dy)] = seen.get((dx, dy), 0) + 1
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, fx, fy = data[:3]
    pts = [(data[i], data[i + 1]) for i in range(3, 3 + 2 * n, 2)]
    print(blocked_pairs(n, fx, fy, pts))


main()

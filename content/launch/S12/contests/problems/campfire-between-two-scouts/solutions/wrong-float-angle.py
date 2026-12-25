import sys
from math import gcd, atan2


def blocked_pairs(n, fx, fy, pts):
    # pts is a list of (x, y). Return the number of blocked pairs.
    seen = {}
    total = 0
    for i, (x, y) in enumerate(pts):
        dx, dy = x - fx, y - fy
        a = atan2(dy, dx)
        total += seen.get(atan2(-dy, -dx), 0)
        seen[a] = seen.get(a, 0) + 1
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, fx, fy = data[:3]
    pts = [(data[i], data[i + 1]) for i in range(3, 3 + 2 * n, 2)]
    print(blocked_pairs(n, fx, fy, pts))


main()

import sys
from math import gcd


def line_of(dx, dy):
    g = gcd(dx, dy)
    dx, dy = dx // g, dy // g
    if dx < 0 or (dx == 0 and dy < 0):
        dx, dy = -dx, -dy
    return dx, dy


def most_trees(wx, wy, x, y):
    seen = {}
    for a, b in zip(x, y):
        key = line_of(a - wx, b - wy)
        seen[key] = seen.get(key, 0) + 1  # viz: tree
    best = 0
    for (a, b), c in seen.items():
        best = max(best, c + seen.get(line_of(-b, a), 0))
    return best


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, wx, wy = d[:3]
    print(most_trees(wx, wy, d[3::2], d[4::2]))


main()

import sys
from math import gcd


def line_of(dx, dy):
    if dx == 0:
        return "v", 0
    return "s", dy / dx + 0.0


def most_trees(wx, wy, x, y):
    seen = {}
    for a, b in zip(x, y):
        key = line_of(a - wx, b - wy)
        seen[key] = seen.get(key, 0) + 1  # viz: tree
    best = 0
    for (a, b), c in seen.items():
        if a == "v":
            other = ("s", 0.0)
        elif b == 0:
            other = ("v", 0)
        else:
            other = ("s", -1 / b)
        best = max(best, c + seen.get(other, 0))
    return best


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, wx, wy = d[:3]
    print(most_trees(wx, wy, d[3::2], d[4::2]))


main()

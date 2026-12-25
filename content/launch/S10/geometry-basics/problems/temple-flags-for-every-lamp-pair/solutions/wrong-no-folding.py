import sys
from functools import cmp_to_key


def total_cloth(x, y):
    # Post i is at (x[i], y[i]). Return the sum of twice the areas of all flags.
    points = []
    for a, b in zip(x, y):

        points.append((a, b))
    from math import atan2, tau
    points.sort(key=lambda p: atan2(p[1], p[0]) % tau)
    total = 0
    sx = sy = 0
    for a, b in points:
        total += sx * b - sy * a
        sx, sy = sx + a, sy + b  # viz: add
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    end = 1 + 2 * data[0]
    print(total_cloth(data[1:end:2], data[2:end:2]))


main()

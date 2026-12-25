import sys
from functools import cmp_to_key


def total_cloth(x, y):
    # Post i is at (x[i], y[i]). Return the sum of twice the areas of all flags.
    points = []
    for a, b in zip(x, y):
        if b < 0 or (b == 0 and a < 0):
            a, b = -a, -b
        points.append((a, b))
    points.sort(key=cmp_to_key(lambda p, q: p[1] * q[0] - p[0] * q[1]))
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

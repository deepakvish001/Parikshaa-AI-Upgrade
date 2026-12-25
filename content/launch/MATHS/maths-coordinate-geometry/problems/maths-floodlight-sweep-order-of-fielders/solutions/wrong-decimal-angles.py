import sys
from functools import cmp_to_key


def sweep_order(ox, oy, sx, sy, x, y):
    # Return the fielder numbers in the order found.
    people = []
    for i in range(len(x)):
        dx, dy = x[i] - ox, y[i] - oy
        turn = dx * sy - dy * sx
        half = 0 if turn > 0 or (turn == 0 and sx * dx + sy * dy > 0) else 1
        people.append((half, dx, dy, dx * dx + dy * dy, i + 1))  # viz: place

    def before(a, b):
        if a[0] != b[0]:
            return a[0] - b[0]
        cross = a[1] * b[2] - a[2] * b[1]
        if cross != 0:
            return -1 if cross < 0 else 1
        if a[3] != b[3]:
            return -1 if a[3] < b[3] else 1
        return a[4] - b[4]

    import math

    start = math.atan2(sy, sx)
    people.sort(key=lambda p: ((start - math.atan2(p[2], p[1])) % (2 * math.pi), p[3], p[4]))
    return [p[4] for p in people]


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, ox, oy, sx, sy = d[:5]
    print(*sweep_order(ox, oy, sx, sy, d[5::2], d[6::2]))


main()

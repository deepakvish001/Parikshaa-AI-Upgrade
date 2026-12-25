import sys
from math import hypot


def main():
    data = list(map(int, sys.stdin.read().split()))
    knots = [(data[1 + 2 * i], data[2 + 2 * i]) for i in range(data[0])]
    ways = set()
    for x, y in knots:
        ways.add((-y, x))
    for x, y in knots:
        for u, v in knots:
            ways.add((x + u, y + v))
            ways.add((x - u, y - v))
    ways.discard((0, 0))
    best = 0.0
    for dx, dy in ways:
        length = hypot(dx, dy)
        worst = 1e18
        for x, y in knots:
            d = abs(dx * y - dy * x) / length
            if d < worst:
                worst = d
                if worst <= best:
                    break
        best = max(best, worst)
    print("%.9f" % best)


main()

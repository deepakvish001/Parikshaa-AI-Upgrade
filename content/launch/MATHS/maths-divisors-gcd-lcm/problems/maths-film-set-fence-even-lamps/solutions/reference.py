import sys


def even_lamps(points):
    # points is a list of (x, y) corners in order. Return the number of lamps.
    total = 0
    n = len(points)
    for i in range(n):
        x, y = points[i]
        dx = points[(i + 1) % n][0] - x
        dy = points[(i + 1) % n][1] - y
        g, rest = abs(dx), abs(dy)
        while rest:
            g, rest = rest, g % rest
        even_start = (x + y) % 2 == 0
        if (dx // g + dy // g) % 2 == 0:
            add = g if even_start else 0
        else:
            add = (g + 1) // 2 if even_start else g // 2
        total += add  # viz: side
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    points = [(data[1 + 2 * i], data[2 + 2 * i]) for i in range(n)]
    print(even_lamps(points))


main()

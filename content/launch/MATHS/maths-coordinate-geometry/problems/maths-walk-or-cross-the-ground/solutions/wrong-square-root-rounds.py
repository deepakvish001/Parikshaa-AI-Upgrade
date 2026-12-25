import sys


def sort_places(d, places):
    # places is a list of (x, y). Return the three counts.
    groups = [0, 0, 0]
    for x, y in places:
        walk = abs(x) + abs(y)
        square = x * x + y * y
        group = 0 if walk <= d else 1 if square ** 0.5 <= d else 2
        groups[group] += 1  # viz: place
    return tuple(groups)


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    n, d = data[:2]
    places = [(data[2 + 2 * i], data[3 + 2 * i]) for i in range(n)]
    print(*sort_places(d, places))


main()

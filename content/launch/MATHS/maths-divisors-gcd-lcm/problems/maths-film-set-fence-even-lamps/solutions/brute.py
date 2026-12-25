import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    pts = [(data[1 + 2 * i], data[2 + 2 * i]) for i in range(n)]
    lamps = set()
    for i in range(n):
        (ax, ay), (bx, by) = pts[i], pts[(i + 1) % n]
        for x in range(min(ax, bx), max(ax, bx) + 1):
            for y in range(min(ay, by), max(ay, by) + 1):
                if (bx - ax) * (y - ay) == (by - ay) * (x - ax) and (x + y) % 2 == 0:
                    lamps.add((x, y))
    print(len(lamps))


main()

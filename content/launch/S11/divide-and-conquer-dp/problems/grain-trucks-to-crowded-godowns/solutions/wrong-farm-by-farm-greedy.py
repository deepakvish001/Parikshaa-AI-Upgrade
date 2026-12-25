import sys


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    n, m = data[0], data[1]
    spots = data[2 + 2 * n::2]
    rooms = data[3 + 2 * n::2]
    load = [0] * m
    total = 0
    at = 0
    for i in range(n):
        x, w = data[2 + 2 * i], data[3 + 2 * i]

        def added(j):
            return w * abs(spots[j] - x) + max(0, load[j] + w - rooms[j]) ** 2 - max(0, load[j] - rooms[j]) ** 2

        at = min(range(at, m), key=added)
        total += added(at)
        load[at] += w
    print(total)


main()

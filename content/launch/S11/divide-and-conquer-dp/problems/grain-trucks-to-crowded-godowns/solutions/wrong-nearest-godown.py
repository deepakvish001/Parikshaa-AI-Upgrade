import sys


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    n, m = data[0], data[1]
    spots = data[2 + 2 * n::2]
    rooms = data[3 + 2 * n::2]
    load = [0] * m
    total = 0
    for i in range(n):
        x, w = data[2 + 2 * i], data[3 + 2 * i]
        k = min(range(m), key=lambda j: abs(spots[j] - x))
        load[k] += w
        total += w * abs(spots[k] - x)
    for k in range(m):
        total += max(0, load[k] - rooms[k]) ** 2
    print(total)


main()

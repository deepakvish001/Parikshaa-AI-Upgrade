import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    timer = data[2:2 + n]
    sensor = data[2 + n:2 + 2 * n]
    rest = data[2 + 2 * n:]
    roads = [tuple(rest[4 * i:4 * i + 4]) for i in range(m)]
    best = None
    for mask in range(1 << n):
        total = 0
        for i in range(n):
            total += sensor[i] if mask >> i & 1 else timer[i]
        for u, v, kind, w in roads:
            different = (mask >> (u - 1) & 1) != (mask >> (v - 1) & 1)
            if different != (kind == 1):
                total += w
        if best is None or total < best:
            best = total
    print(best)


main()

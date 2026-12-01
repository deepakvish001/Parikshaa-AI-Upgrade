import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    cnt = {}     # (smaller, larger) -> how many tiles so far show these 2 numbers
    pairs = 0
    for i in range(n):
        a, b = int(data[1 + 2 * i]), int(data[2 + 2 * i])
        lo, hi = min(a, b), max(a, b)   # turn the tile so the smaller number comes first
        seen = cnt.get((lo, hi), 0)
        pairs += seen   # viz: tile
        cnt[(lo, hi)] = seen + 1
    print(pairs)


main()

import sys


def safe_tiles(k, tiles):
    # Return a safe list with at least len(tiles) / (k + 1) numbers.
    P = 2147483647
    parts = k * k - 1
    r = 1001999
    while True:
        r = r * 48271 % P
        chosen = []
        for tile in tiles:
            rest = tile * r % P
            if P < rest * parts < k * P:  # viz: tile
                chosen.append(tile)
        if len(chosen) * (k + 1) >= len(tiles):
            return chosen


def main():
    data = list(map(int, sys.stdin.read().split()))
    chosen = safe_tiles(data[1], data[2:])
    print(len(chosen))
    print(*chosen)


main()

import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    for k in range(data[0]):
        a, n = data[2 * k + 1], data[2 * k + 2]
        first = {}
        pot, tile = 1 % n, 0
        while pot not in first:
            first[pot] = tile
            pot = pot * a % n
            tile += 1
        print(first[pot], tile - first[pot])


main()

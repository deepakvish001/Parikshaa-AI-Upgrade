import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, L, sizes = data[0], data[1], data[2:]
    ways = [1] + [0] * L
    for s in sizes:
        for t in range(s, L + 1):
            ways[t] = (ways[t] + ways[t - s]) % 1000000007
    print(ways[L])


main()

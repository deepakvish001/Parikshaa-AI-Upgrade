import sys


def count_ways(n, x, note):
    mod = 1000000007
    ways = [1] + [0] * x
    for v in note:
        for s in range(x, v - 1, -1):
            ways[s] = (ways[s] + ways[s - v]) % mod
        now = ways[x]  # viz: value
    return ways[x]


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(count_ways(data[0], data[1], data[2:]))


main()

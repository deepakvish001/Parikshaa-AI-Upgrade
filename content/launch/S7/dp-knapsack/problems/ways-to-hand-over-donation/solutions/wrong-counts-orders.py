import sys


def count_ways(n, x, note):
    mod = 1000000007
    ways = [1] + [0] * x
    for s in range(1, x + 1):
        for v in note:
            if v <= s:
                ways[s] = (ways[s] + ways[s - v]) % mod
    return ways[x]


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(count_ways(data[0], data[1], data[2:]))


main()

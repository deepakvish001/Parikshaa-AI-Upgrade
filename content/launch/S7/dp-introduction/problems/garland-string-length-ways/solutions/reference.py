import sys


def garland_ways(n, lo, hi):
    ways = [0] * (n + 1)
    ways[0] = 1
    window = 0
    for i in range(1, n + 1):
        if i >= lo:
            window += ways[i - lo]
        if i > hi:
            window -= ways[i - hi - 1]
        ways[i] = window % 1000000007  # viz: size
    return ways[n]


def main():
    print(garland_ways(*[int(x) for x in sys.stdin.read().split()]))


main()

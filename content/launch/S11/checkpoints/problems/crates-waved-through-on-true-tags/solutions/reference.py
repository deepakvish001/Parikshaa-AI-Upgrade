import sys


def count_ways(n, tags):
    # tags is a list of n numbers. Return the number of ways modulo 1000000007.
    mod = 1000000007
    ways = [0] * (2 * n + 2)
    start = n
    ways[start] = 1
    total = 1
    for tag in tags:
        stay = ways[start + tag] if start + tag < len(ways) else 0
        start -= 1
        if stay:
            ways[start + tag] = (ways[start + tag] + stay) % mod
        total = (total + stay) % mod  # viz: crate
    return total


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    print(count_ways(n, [int(x) for x in data[1:1 + n]]))


main()

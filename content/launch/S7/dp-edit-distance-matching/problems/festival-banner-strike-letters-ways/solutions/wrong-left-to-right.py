import sys


def count_ways(s, t):
    mod = 1000000007
    m = len(t)
    ways = [1] + [0] * m
    where = {}
    for j in range(1, m + 1):
        where.setdefault(t[j - 1], []).append(j)
    for c in s:
        for j in where.get(c, []):
            ways[j] = (ways[j] + ways[j - 1]) % mod
        last = ways[m]  # viz: letter
    return ways[m]


def main():
    s, t = sys.stdin.read().split()
    print(count_ways(s, t))


main()

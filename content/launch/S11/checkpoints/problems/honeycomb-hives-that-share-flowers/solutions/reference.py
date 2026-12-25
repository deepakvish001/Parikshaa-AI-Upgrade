import sys
from bisect import bisect_left


def one_way(first):
    low, high = first
    ends = sorted(high)
    return sum(bisect_left(ends, v) for v in low)


def two_ways(first, second):
    low1, high1 = first
    low2, high2 = second
    n = len(low1)
    keys = sorted(high2)
    tree = [0] * (n + 1)
    by_end = sorted(zip(high1, high2))
    total = at = 0
    for start, other in sorted(zip(low1, low2)):
        while at < n and by_end[at][0] < start:
            i = bisect_left(keys, by_end[at][1]) + 1
            while i <= n:
                tree[i] += 1
                i += i & -i
            at += 1
        i = bisect_left(keys, other)
        while i:
            total += tree[i]
            i &= i - 1
    return total


def sharing_pairs(a, b, r):
    n = len(a)

    def band(values):
        return [v - s for v, s in zip(values, r)], [v + s for v, s in zip(values, r)]

    east = band(a)
    north = band(b)
    diagonal = band([x + y for x, y in zip(a, b)])
    west = band([-x for x in a])
    apart = 0
    for direction in (east, diagonal, north):
        apart += one_way(direction)  # viz: one
    for first, second in ((east, diagonal), (diagonal, north), (north, west)):
        apart -= two_ways(first, second)  # viz: two
    return n * (n - 1) // 2 - apart


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(sharing_pairs(data[1::3], data[2::3], data[3::3]))


main()

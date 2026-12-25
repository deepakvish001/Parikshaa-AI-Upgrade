import sys


def linked_villages(n, parent, height, levels):
    # parent[i], height[i] are for places 2..n. Return one count for each level.
    low = [10**10] * (n + 1)
    for i in range(2, n + 1):
        low[i] = min(low[parent[i]], height[i])
    values = sorted(low[2:])
    counts = []
    for w in levels:
        cut = bisect.bisect_right(values, w)
        counts.append(1 + len(values) - cut)  # viz: ask
    return counts


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    parent = [0, 0] + data[2:2 * n:2]
    height = [0, 0] + data[3:2 * n:2]
    print(*linked_villages(n, parent, height, data[2 * n:]))


import bisect
main()

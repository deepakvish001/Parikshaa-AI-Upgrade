import sys
from bisect import bisect_right


def least_travel(n, limit, p, q, source, target):
    # source and target are indexed 1..n. Return the smallest total travel.
    inf = 1 << 60
    spots = sorted(set(target[1:]))
    where = {x: i for i, x in enumerate(spots)}
    size = len(spots)
    below = [inf] * (2 * size)  # value - level, for a resting cage below the job
    above = [inf] * (2 * size)  # value + level, for a resting cage above it
    newest = [0] * size  # the latest run start that left a cage at this level

    def put(at, value):
        for tree, x in ((below, value - spots[at]), (above, value + spots[at])):
            i = at + size
            tree[i] = x
            while i > 1:
                x = tree[i] if tree[i] < tree[i ^ 1] else tree[i ^ 1]
                i >>= 1
                if tree[i] == x:
                    break
                tree[i] = x

    def least(tree, lo, hi):
        best = inf
        lo += size
        hi += size
        while lo < hi:
            if lo & 1:
                if tree[lo] < best:
                    best = tree[lo]
                lo += 1
            if hi & 1:
                hi -= 1
                if tree[hi] < best:
                    best = tree[hi]
            lo >>= 1
            hi >>= 1
        return best

    # road[i]: travel of jobs 2..i when one cage does all of them after job 1
    road = [0] * (n + 1)
    for i in range(2, n + 1):
        road[i] = road[i - 1] + abs(target[i - 1] - source[i]) + abs(source[i] - target[i])
    load = abs(source[1] - target[1])
    by_a = abs(p - source[1]) + load
    by_b = abs(q - source[1]) + load
    value = [inf] * (n + 1)  # value[k] = cost[k] - road[k], job k starts a run
    if n <= limit:
        answer = min(by_a, by_b) + road[n]
    else:
        answer = inf
    for i in range(2, n + 1):
        k = i - limit - 1
        if k >= 2:
            at = where[target[k - 1]]
            if newest[at] == k:
                put(at, inf)
        k = i - 1
        if k >= 2:
            at = where[target[k - 1]]
            newest[at] = k  # never worse than an older start at this level
            put(at, value[k])
        a = source[i]
        cut = bisect_right(spots, a)
        best = min(least(below, 0, cut) + a, least(above, cut, size) - a)
        if i - 1 <= limit:
            best = min(best, by_a + abs(q - a), by_b + abs(p - a))
        cost = best + road[i - 1] + abs(a - target[i])
        value[i] = cost - road[i]  # viz: change
        if n - i + 1 <= limit:
            answer = min(answer, value[i] + road[n])
    return answer


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, limit, p, q = data[:4]
    print(least_travel(n, limit, p, q, [0] + data[4::2], [0] + data[5::2]))


main()

import sys
from bisect import bisect_left, insort

TOP = 1 << 17


def count_batches(n, a, g, queries):
    # a[0] is the ticket of day 1. queries is a list of (l, r). Return a list of answers.
    tree = [0] * (2 * TOP)
    bit = [0] * (n + 2)
    low = [0] * TOP
    high = [0] * TOP
    live = []

    def add(i, d):
        while i <= n:
            bit[i] += d
            i += i & -i

    def drop(v):
        add(low[v], -1)
        add(high[v] + 1, 1)

    def latest(lo, hi):
        best = 0
        lo += TOP
        hi += TOP + 1
        while lo < hi:
            if lo & 1:
                best = max(best, tree[lo])
                lo += 1
            if hi & 1:
                hi -= 1
                best = max(best, tree[hi])
            lo >>= 1
            hi >>= 1
        return best

    waiting = [[] for _ in range(n + 1)]
    for i, (l, r) in enumerate(queries):
        waiting[r].append((l, i))
    answer = [0] * len(queries)
    for r in range(1, n + 1):
        u = a[r - 1]
        i = bisect_left(live, max(1, u - g + 1))
        j = bisect_left(live, u)
        for v in live[i:j]:
            drop(v)
        del live[i:j]
        at = bisect_left(live, u)
        if at < len(live) and live[at] == u:
            drop(u)
        else:
            insort(live, u)
        node = u + TOP
        while node:
            tree[node] = r
            node >>= 1
        first = latest(u + 1, min(TOP - 1, u + g - 1)) + 1
        low[u] = first
        high[u] = r
        add(low[u], 1)
        add(r + 1, -1)  # viz: day
        for l, k in waiting[r]:
            total = 0
            while l:
                total += bit[l]
                l &= l - 1
            answer[k] = total  # viz: ask
    return answer


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q, g = data[:3]
    a = data[3:3 + n]
    rest = data[3 + n:]
    queries = list(zip(rest[0::2], rest[1::2]))
    print("\n".join(map(str, count_batches(n, a, g, queries))))


main()

import sys
import heapq
from bisect import bisect_left, bisect_right


def sweep(values, asks):
    # asks[i] lists (plan, x): the cost of the reaches before i with every level at most x.
    keys = sorted(set(values))
    size = len(keys)
    count = [0] * (size + 1)
    total = [0] * (size + 1)

    def change(value, sign):
        at = size - bisect_left(keys, value)
        while at <= size:
            count[at] += sign
            total[at] += sign * value
            at += at & -at

    heap = []
    best = 0
    out = {}
    for i, v in enumerate(values):
        for plan, x in asks[i]:
            at = size - bisect_right(keys, x)
            above = 0
            weight = 0
            while at > 0:
                above += count[at]
                weight += total[at]
                at &= at - 1
            out[plan] = best + weight - above * x  # viz: read
        heapq.heappush(heap, -v)
        change(v, 1)
        top = -heapq.heappop(heap)  # viz: trim
        change(top, -1)
        best += top - v
        if i + 1 < len(values):
            heapq.heappush(heap, -v)
            change(v, 1)
    return out


def pinned_costs(h, plans):
    def one(values, x):
        heap = []
        best = 0
        for v in values:
            heapq.heappush(heap, -v)
            top = -heapq.heappop(heap)
            best += top - v
            heapq.heappush(heap, -v)
        return best + sum(-b - x for b in heap if -b > x)

    return [one(h[:k - 1], x) + one([-v for v in reversed(h[k:])], -x) + abs(h[k - 1] - x) for k, x in plans]
    n = len(h)
    before = [[] for _ in range(n)]
    after = [[] for _ in range(n)]
    for j, (k, x) in enumerate(plans):
        before[k - 1].append((j, x))
        after[n - k].append((j, -x))
    left = sweep(h, before)
    right = sweep([-v for v in reversed(h)], after)
    return [left[j] + right[j] + abs(h[k - 1] - x) for j, (k, x) in enumerate(plans)]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    h = data[2:n + 2]
    plans = [(data[n + 2 + 2 * j], data[n + 3 + 2 * j]) for j in range(q)]
    print(*pinned_costs(h, plans), sep="\n")


main()

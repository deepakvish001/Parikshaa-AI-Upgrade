import sys
import bisect


def clear_tags(n, q, d, a, l, r):
    # a has n tags; order k asks about positions l[k]..r[k] (from 1).
    values = sorted(set(a))
    size = 1
    while size < len(values):
        size *= 2
    spans = []
    for x in a:
        spans.append((bisect.bisect_left(values, x - d) + size, bisect.bisect_right(values, x + d) + size,
                      bisect.bisect_left(values, x) + size))

    def nearest(order):
        tree = [0] * (2 * size)
        found = [0] * n
        for step, i in enumerate(order, 1):
            lo, hi, node = spans[i]
            best = 0
            while lo < hi:
                if lo & 1:
                    if tree[lo] > best:
                        best = tree[lo]
                    lo += 1
                if hi & 1:
                    hi -= 1
                    if tree[hi] > best:
                        best = tree[hi]
                lo >>= 1
                hi >>= 1
            found[i] = best
            while node:
                tree[node] = step
                node >>= 1
        return found

    left = nearest(range(n))
    right = nearest(range(n - 1, -1, -1))
    events = [[] for _ in range(n + 2)]
    for i in range(1, n + 1):
        low = left[i - 1]
        high = n + 1 - right[i - 1] if right[i - 1] else n + 1
        events[low + 1].append((i, high, 1))  # viz: box
        events[i + 1].append((i, high, -1))
    asked = [[] for _ in range(n + 1)]
    for k in range(q):
        asked[l[k]].append(k)
    fenwick = [0] * (n + 2)
    counts = [0] * q
    for k in range(q):
        total = 0
        for i in range(l[k], r[k] + 1):
            if left[i - 1] < l[k] and (not right[i - 1] or n + 1 - right[i - 1] > r[k]):
                total += 1
        counts[k] = total
    for start in range(1, 1):
        for first, stop, sign in events[start]:
            p = first
            while p <= n:
                fenwick[p] += sign
                p += p & -p
            p = stop
            while p <= n:
                fenwick[p] -= sign
                p += p & -p
        for k in asked[start]:
            p = r[k]
            total = 0
            while p:
                total += fenwick[p]
                p -= p & -p
            counts[k] = total  # viz: ask
    return counts


def main():
    data = sys.stdin.buffer.read().split()
    n, q, d = int(data[0]), int(data[1]), int(data[2])
    a = [int(x) for x in data[3:3 + n]]
    l = [int(x) for x in data[3 + n::2]]
    r = [int(x) for x in data[4 + n::2]]
    print(*clear_tags(n, q, d, a, l, r))


main()

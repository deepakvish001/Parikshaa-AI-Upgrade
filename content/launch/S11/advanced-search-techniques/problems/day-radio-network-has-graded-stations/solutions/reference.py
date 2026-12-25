import sys


def first_days(h, links, requests):
    # links[d] = (u, v), requests[j] = (u, lo, hi, k), stations from 1. Return the days.
    n, m, q = len(h), len(links), len(requests)
    parent, size = list(range(n)), [1] * n
    nxt, tail = [-1] * n, list(range(n))

    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    def union(u, v):
        a, b = find(u - 1), find(v - 1)
        if a == b:
            return None
        if size[a] < size[b]:
            a, b = b, a
        parent[b] = a
        size[a] += size[b]
        return a, b

    for u, v in links:
        pair = union(u, v)
        if pair:
            a, b = pair
            nxt[tail[a]] = b
            tail[a] = tail[b]
    place, order = [0] * n, []
    for root in range(n):
        if find(root) == root:
            x = root
            while x >= 0:
                place[x] = len(order)
                order.append(h[x])
                x = nxt[x]
    base = 1
    while base < n:
        base *= 2
    tree = [[] for _ in range(2 * base)]
    for i in range(n):
        tree[base + i] = [order[i]]
    for i in range(base - 1, 0, -1):
        tree[i] = sorted(tree[2 * i] + tree[2 * i + 1])

    lo, hi = [0] * q, [m + 1] * q
    while True:
        ask = [[] for _ in range(m + 1)]
        active = False
        for j in range(q):
            if lo[j] < hi[j]:
                ask[(lo[j] + hi[j]) // 2].append(j)
                active = True
        if not active:
            break
        parent[:] = range(n)
        size[:] = [1] * n
        for day in range(m + 1):
            if day:
                union(*links[day - 1])
            for j in ask[day]:
                u, low, high, k = requests[j]
                root = find(u - 1)
                a = place[root] + base
                b = a + size[root]
                got = 0
                while a < b:
                    if a & 1:
                        row = tree[a]
                        got += bisect_right(row, high) - bisect_left(row, low)
                        a += 1
                    if b & 1:
                        b -= 1
                        row = tree[b]
                        got += bisect_right(row, high) - bisect_left(row, low)
                    a //= 2
                    b //= 2
                if got >= k:  # viz: test
                    hi[j] = day
                else:
                    lo[j] = day + 1
    return [d if d <= m else -1 for d in lo]


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, m, q = d[0], d[1], d[2]
    at = 3 + n
    links = [(d[at + 2 * i], d[at + 2 * i + 1]) for i in range(m)]
    at += 2 * m
    requests = [tuple(d[at + 4 * j:at + 4 * j + 4]) for j in range(q)]
    print("\n".join(map(str, first_days(d[3:3 + n], links, requests))))


from bisect import bisect_left, bisect_right

main()

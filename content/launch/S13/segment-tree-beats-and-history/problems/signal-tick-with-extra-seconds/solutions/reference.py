import sys
from math import gcd


def common_ticks(n, cycle, orders):
    # orders: tuples (1, l, r, x), (2, p, c) or (3, l, r, d). Return the list of answers.
    size = 1
    while size < n:
        size *= 2
    top = [-1] * (2 * size)       # the longest cycle
    top[size:size + n] = cycle
    second = [-1] * (2 * size)    # the second longest, -1 if there is none
    step = [0] * (2 * size)       # gcd of the differences among all cycles below the longest

    def pull(x):
        a, b = 2 * x, 2 * x + 1
        if top[a] < top[b]:
            a, b = b, a
        top[x] = top[a]
        g = gcd(step[a], step[b])
        best = second[a]
        others = (second[b],) if top[a] == top[b] else (second[b], top[b])
        for c in others:
            if c >= 0:
                if best >= 0:
                    g = gcd(g, c - best)
                if c > best:
                    best = c
        second[x] = best
        step[x] = g

    def push(x):
        limit = top[x]
        if top[2 * x] > limit:
            top[2 * x] = limit
        if top[2 * x + 1] > limit:
            top[2 * x + 1] = limit

    def cut(x, lo, hi, l, r, limit):
        if top[x] <= limit:
            return
        if l <= lo and hi <= r and second[x] < limit:
            top[x] = limit
            return
        push(x)
        mid = (lo + hi) // 2
        if l <= mid:
            cut(2 * x, lo, mid, l, r, limit)
        if r > mid:
            cut(2 * x + 1, mid + 1, hi, l, r, limit)
        pull(x)

    def replace(x, lo, hi, p, c):
        if lo == hi:
            top[x] = c
            return
        push(x)
        mid = (lo + hi) // 2
        if p <= mid:
            replace(2 * x, lo, mid, p, c)
        else:
            replace(2 * x + 1, mid + 1, hi, p, c)
        pull(x)

    def ask(x, lo, hi, l, r, d):
        if l <= lo and hi <= r:
            if second[x] < 0:
                return top[x] + d
            return gcd(top[x] + d, second[x] + d, step[x])
        push(x)
        mid = (lo + hi) // 2
        tick = 0
        if l <= mid:
            tick = ask(2 * x, lo, mid, l, r, d)
        if r > mid:
            tick = gcd(tick, ask(2 * x + 1, mid + 1, hi, l, r, d))
        return tick

    for x in range(size - 1, 0, -1):
        pull(x)
    out = []
    for order in orders:
        kind = order[0]  # viz: order
        if kind == 1:
            cut(1, 1, size, order[1], order[2], order[3])
        elif kind == 2:
            replace(1, 1, size, order[1], order[2])
        else:
            out.append(ask(1, 1, size, order[1], order[2], order[3]))
    return out


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, k, q = data[:3]
    cycle = [data[3 + i % k] for i in range(n)]
    at = 3 + k
    orders = []
    for _ in range(q):
        size = 3 if data[at] == 2 else 4
        orders.append(tuple(data[at:at + size]))
        at += size
    print("\n".join(map(str, common_ticks(n, cycle, orders))))


main()

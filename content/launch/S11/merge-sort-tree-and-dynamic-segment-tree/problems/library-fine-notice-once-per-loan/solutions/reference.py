import sys


def overdue_notices(n, days, events):
    # events: (1, l, r, d) or (2, i, d). Return the count of every event of type 1.
    size = 1
    while size < n:
        size *= 2
    gone = 1 << 62
    low = [gone] * (2 * size)
    low[size:size + n] = days
    lazy = [0] * (2 * size)
    for v in range(size - 1, 0, -1):
        low[v] = min(low[2 * v], low[2 * v + 1])

    def push(v):
        d = lazy[v]
        if d:
            for c in (2 * v, 2 * v + 1):
                low[c] -= d
                lazy[c] += d
            lazy[v] = 0

    def sweep(v):
        if low[v] > 0:
            return 0
        if v >= size:
            low[v] = gone  # viz: late
            return 1
        push(v)
        found = sweep(2 * v) + sweep(2 * v + 1)
        low[v] = min(low[2 * v], low[2 * v + 1])
        return found

    def take(v, lo, hi, l, r, d):
        if r < lo or hi < l:
            return 0
        if l <= lo and hi <= r:
            low[v] -= d
            lazy[v] += d
            return sweep(v)
        push(v)
        mid = (lo + hi) // 2
        found = take(2 * v, lo, mid, l, r, d) + take(2 * v + 1, mid + 1, hi, l, r, d)
        low[v] = min(low[2 * v], low[2 * v + 1])
        return found

    def issue(i, d):
        v = size + i - 1
        for shift in range(size.bit_length() - 1, 0, -1):
            push(v >> shift)
        low[v] = d  # viz: again
        v //= 2
        while v:
            low[v] = min(low[2 * v], low[2 * v + 1])
            v //= 2

    out = []
    for e in events:
        if e[0] == 1:
            out.append(take(1, 1, size, e[1], e[2], e[3]))
        else:
            issue(e[1], e[2])
    return out


def main():
    data = iter(map(int, sys.stdin.buffer.read().split()))
    n, q = next(data), next(data)
    days = [next(data) for _ in range(n)]
    events = []
    for _ in range(q):
        if next(data) == 1:
            events.append((1, next(data), next(data), next(data)))
        else:
            events.append((2, next(data), next(data)))
    print("\n".join(map(str, overdue_notices(n, days, events))))


main()

import sys


def trip_counts(n, cap, ops):
    # ops[i] = (t, l, r, x): t = 1 adds load x to transformers l..r, t = 2 replaces transformer l by one of capacity r.
    huge = 10 ** 18
    low = [0] * (4 * n)
    wait = [0] * (4 * n)

    def build(v, lo, hi):
        if lo == hi:
            low[v] = cap[lo - 1]
            return
        mid = (lo + hi) // 2
        build(2 * v, lo, mid)
        build(2 * v + 1, mid + 1, hi)
        low[v] = min(low[2 * v], low[2 * v + 1])

    def take(v, x):
        low[v] -= x
        wait[v] += x

    def push(v):
        if wait[v]:
            take(2 * v, wait[v])
            take(2 * v + 1, wait[v])
            wait[v] = 0

    def load(v, lo, hi, l, r, x):
        if l <= lo and hi <= r and low[v] >= x:
            take(v, x)
            return 0
        if lo == hi:
            low[v] = cap[lo - 1]
            return 1
        push(v)
        mid = (lo + hi) // 2
        trips = 0
        if l <= mid:
            trips += load(2 * v, lo, mid, l, r, x)
        if r > mid:
            trips += load(2 * v + 1, mid + 1, hi, l, r, x)
        low[v] = min(low[2 * v], low[2 * v + 1])
        return trips

    def fit(v, lo, hi, i, c):
        if lo == hi:
            low[v] = c
            return
        push(v)
        mid = (lo + hi) // 2
        if i <= mid:
            fit(2 * v, lo, mid, i, c)
        else:
            fit(2 * v + 1, mid + 1, hi, i, c)
        low[v] = min(low[2 * v], low[2 * v + 1])

    build(1, 1, n)
    answers = []
    for op in ops:
        t, l, r, x = op  # viz: op
        if t == 1:
            answers.append(load(1, 1, n, l, r, x))
        else:
            fit(1, 1, n, l, r)
    return answers


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, q = next(data), next(data)
    cap = [next(data) for _ in range(n)]
    ops = []
    for _ in range(q):
        t = next(data)
        l, r = next(data), next(data)
        ops.append((t, l, r, next(data) if t in (1,) else 0))
    for line in trip_counts(n, cap, ops):
        print(line)


main()

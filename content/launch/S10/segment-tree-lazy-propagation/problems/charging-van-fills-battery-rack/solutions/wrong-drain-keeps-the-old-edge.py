import sys


def charge_rack(n, cap, ops):
    # ops[i] = (t, a, b, 0): t = 1 sends a van to battery a with b units, t = 2 takes batteries a..b out and empties them.
    total = [0] * (4 * n)
    room = [0] * (4 * n)
    right = [0] * (4 * n)
    mark = [0] * (4 * n)
    left_units = 0
    last = 0

    def pull(v):
        room[v] = room[2 * v] + room[2 * v + 1]
        right[v] = right[2 * v + 1] or right[2 * v]

    def build(v, lo, hi):
        if lo == hi:
            total[v] = room[v] = cap[lo - 1]
            right[v] = lo
            return
        mid = (lo + hi) // 2
        build(2 * v, lo, mid)
        build(2 * v + 1, mid + 1, hi)
        total[v] = total[2 * v] + total[2 * v + 1]
        pull(v)

    def put(v, hi, m):
        # m = 1: every battery of the node is full, m = 2: every one is empty
        mark[v] = m
        room[v] = 0 if m == 1 else total[v]
        if m == 1:
            right[v] = 0

    def push(v, lo, hi):
        if mark[v]:
            mid = (lo + hi) // 2
            put(2 * v, mid, mark[v])
            put(2 * v + 1, hi, mark[v])
            mark[v] = 0

    def pour(v, lo, hi, p):
        nonlocal left_units, last
        if hi < p or left_units == 0 or room[v] == 0:
            return
        if p <= lo and room[v] <= left_units:
            left_units -= room[v]
            last = right[v]
            put(v, hi, 1)
            return
        if lo == hi:
            room[v] -= left_units
            left_units = 0
            last = lo
            return
        push(v, lo, hi)
        mid = (lo + hi) // 2
        pour(2 * v, lo, mid, p)
        pour(2 * v + 1, mid + 1, hi, p)
        pull(v)

    def drain(v, lo, hi, l, r):
        if l <= lo and hi <= r:
            got = total[v] - room[v]
            put(v, hi, 2)
            return got
        push(v, lo, hi)
        mid = (lo + hi) // 2
        got = 0
        if l <= mid:
            got += drain(2 * v, lo, mid, l, r)
        if r > mid:
            got += drain(2 * v + 1, mid + 1, hi, l, r)
        pull(v)
        return got

    build(1, 1, n)
    answers = []
    for op in ops:
        t, l, r, _ = op  # viz: op
        if t == 1:
            left_units, last = r, 0
            pour(1, 1, n, l)
            answers.append((last, left_units))
        else:
            answers.append((drain(1, 1, n, l, r),))
    return answers


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, q = next(data), next(data)
    cap = [next(data) for _ in range(n)]
    ops = []
    for _ in range(q):
        t = next(data)
        l, r = next(data), next(data)
        ops.append((t, l, r, 0))
    for line in charge_rack(n, cap, ops):
        print(*line)


main()

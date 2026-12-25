import sys


def free_stretch(n, ops):
    # ops[i] = (t, l, r, 0): t = 1 opens a permit on l..r, t = 2 closes one, t = 3 asks for the longest free run inside l..r.
    low = [0] * (4 * n)
    wait = [0] * (4 * n)
    size = [0] * (4 * n)
    pre = [0] * (4 * n)
    suf = [0] * (4 * n)
    best = [0] * (4 * n)

    def build(v, lo, hi):
        size[v] = pre[v] = suf[v] = best[v] = hi - lo + 1
        if lo < hi:
            mid = (lo + hi) // 2
            build(2 * v, lo, mid)
            build(2 * v + 1, mid + 1, hi)

    def join(a, b):
        # each part is (length, minimum, run at left, run at right, best run)
        m = min(a[1], b[1])
        ap, asu, ab = a[2:] if a[1] == m else (0, 0, 0)
        bp, bsu, bb = b[2:] if b[1] == m else (0, 0, 0)
        left = a[0] + bp if ap == a[0] else ap
        right = b[0] + asu if bsu == b[0] else bsu
        return (a[0] + b[0], m, left, right, max(ab, bb, asu + bp))

    def part(v):
        return (size[v], low[v], pre[v], suf[v], best[v])

    def add(v, d):
        low[v] += d
        wait[v] += d

    def push(v):
        if wait[v]:
            add(2 * v, wait[v])
            add(2 * v + 1, wait[v])
            wait[v] = 0

    def update(v, lo, hi, l, r, d):
        if l <= lo and hi <= r:
            add(v, d)
            return
        push(v)
        mid = (lo + hi) // 2
        if l <= mid:
            update(2 * v, lo, mid, l, r, d)
        if r > mid:
            update(2 * v + 1, mid + 1, hi, l, r, d)
        _, low[v], pre[v], suf[v], best[v] = join(part(2 * v), part(2 * v + 1))

    def ask(v, lo, hi, l, r):
        if l <= lo and hi <= r:
            return part(v)
        push(v)
        mid = (lo + hi) // 2
        if r <= mid:
            return ask(2 * v, lo, mid, l, r)
        if l > mid:
            return ask(2 * v + 1, mid + 1, hi, l, r)
        return join(ask(2 * v, lo, mid, l, r), ask(2 * v + 1, mid + 1, hi, l, r))

    build(1, 1, n)
    answers = []
    for op in ops:
        t, l, r, _ = op  # viz: op
        if t == 3:
            res = ask(1, 1, n, l, r)
            answers.append(res[4] if res[1] == 0 else 0)
        else:
            update(1, 1, n, l, r, 1 if t == 1 else -1)
    return answers


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, q = next(data), next(data)
    ops = []
    for _ in range(q):
        t = next(data)
        l, r = next(data), next(data)
        ops.append((t, l, r, 0))
    for line in free_stretch(n, ops):
        print(line)


main()

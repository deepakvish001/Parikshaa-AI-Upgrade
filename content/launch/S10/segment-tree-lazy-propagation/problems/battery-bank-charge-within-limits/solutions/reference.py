import sys


def bank_levels(n, C, charge, ops):
    # ops[i] = (t, l, r, x): t = 1 pushes x units into (or draws from) batteries l..r, t = 2 asks for the lowest and highest charge.
    huge = 10 ** 15
    low = [0] * (4 * n)
    high = [0] * (4 * n)
    tag = [(0, -huge, huge)] * (4 * n)

    def clip(y, b, c):
        return b if y < b else c if y > c else y

    def build(v, lo, hi):
        if lo == hi:
            low[v] = high[v] = charge[lo - 1]
            return
        mid = (lo + hi) // 2
        build(2 * v, lo, mid)
        build(2 * v + 1, mid + 1, hi)
        low[v] = min(low[2 * v], low[2 * v + 1])
        high[v] = max(high[2 * v], high[2 * v + 1])

    def apply(v, a, b, c):
        low[v] = clip(low[v] + a, b, c)
        high[v] = clip(high[v] + a, b, c)
        a0, b0, c0 = tag[v]
        tag[v] = (a0 + a, clip(b0 + a, b, c), clip(c0 + a, b, c))

    def push(v):
        a, b, c = tag[v]
        apply(2 * v, a, b, c)
        apply(2 * v + 1, a, b, c)
        tag[v] = (0, -huge, huge)

    def update(v, lo, hi, l, r, x):
        if l <= lo and hi <= r:
            apply(v, x, 0, C)
            return
        push(v)
        mid = (lo + hi) // 2
        if l <= mid:
            update(2 * v, lo, mid, l, r, x)
        if r > mid:
            update(2 * v + 1, mid + 1, hi, l, r, x)
        low[v] = min(low[2 * v], low[2 * v + 1])
        high[v] = max(high[2 * v], high[2 * v + 1])

    def ask(v, lo, hi, l, r):
        if l <= lo and hi <= r:
            return low[v], high[v]
        push(v)
        mid = (lo + hi) // 2
        if r <= mid:
            return ask(2 * v, lo, mid, l, r)
        if l > mid:
            return ask(2 * v + 1, mid + 1, hi, l, r)
        a = ask(2 * v, lo, mid, l, r)
        b = ask(2 * v + 1, mid + 1, hi, l, r)
        return min(a[0], b[0]), max(a[1], b[1])

    build(1, 1, n)
    answers = []
    for op in ops:
        t, l, r, x = op  # viz: op
        if t == 1:
            update(1, 1, n, l, r, x)
        else:
            answers.append(ask(1, 1, n, l, r))
    return answers


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, q = next(data), next(data)
    C = next(data)
    charge = [next(data) for _ in range(n)]
    ops = []
    for _ in range(q):
        t = next(data)
        l, r = next(data), next(data)
        ops.append((t, l, r, next(data) if t in (1,) else 0))
    for line in bank_levels(n, C, charge, ops):
        print(*line)


main()

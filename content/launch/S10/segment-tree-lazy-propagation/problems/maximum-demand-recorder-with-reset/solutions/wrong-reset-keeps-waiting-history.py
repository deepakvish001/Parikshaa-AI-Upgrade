import sys


def peak_recorder(n, load, ops):
    # ops[i] = (t, l, r, x): t = 1 adds x, t = 2 sets the load to x, t = 3 asks for the highest recorded peak, t = 4 resets the recorders.
    low = -10 ** 17
    now = [0] * (4 * n)
    peak = [0] * (4 * n)
    # pending tag: (a, b, A, B, keep). now -> max(now + a, b). The highest value reached on the
    # way is max(now + A, B). keep is False when the old recorder was wiped.
    empty = (0, low, low, low, True)
    tag = [empty] * (4 * n)

    def pull(v):
        now[v] = max(now[2 * v], now[2 * v + 1])
        peak[v] = max(peak[2 * v], peak[2 * v + 1])

    def build(v, lo, hi):
        if lo == hi:
            now[v] = peak[v] = load[lo - 1]
            return
        mid = (lo + hi) // 2
        build(2 * v, lo, mid)
        build(2 * v + 1, mid + 1, hi)
        pull(v)

    def apply(v, new):
        a, b, A, B, keep = new
        y = now[v]
        reached = max(y + A, B)
        peak[v] = max(peak[v], reached) if keep else reached
        now[v] = max(y + a, b)
        ta, tb, tA, tB, tkeep = tag[v]
        if keep:
            tA = max(tA, ta + A)
            tB = max(tB, tb + A, B)
        else:
            tA = max(tA, ta + A)
            tB = max(tB, tb + A, B)
            tkeep = False
        tag[v] = (max(ta + a, low), max(tb + a, b), max(tA, low), max(tB, low), tkeep)

    def push(v):
        if tag[v] != empty:
            apply(2 * v, tag[v])
            apply(2 * v + 1, tag[v])
            tag[v] = empty

    def update(v, lo, hi, l, r, new):
        if l <= lo and hi <= r:
            apply(v, new)
            return
        push(v)
        mid = (lo + hi) // 2
        if l <= mid:
            update(2 * v, lo, mid, l, r, new)
        if r > mid:
            update(2 * v + 1, mid + 1, hi, l, r, new)
        pull(v)

    def ask(v, lo, hi, l, r):
        if l <= lo and hi <= r:
            return peak[v]
        push(v)
        mid = (lo + hi) // 2
        res = low
        if l <= mid:
            res = ask(2 * v, lo, mid, l, r)
        if r > mid:
            res = max(res, ask(2 * v + 1, mid + 1, hi, l, r))
        return res

    build(1, 1, n)
    answers = []
    for op in ops:
        t, l, r, x = op  # viz: op
        if t == 1:
            update(1, 1, n, l, r, (x, low, x, low, True))
        elif t == 2:
            update(1, 1, n, l, r, (low, x, low, x, True))
        elif t == 3:
            answers.append(ask(1, 1, n, l, r))
        else:
            update(1, 1, n, l, r, (0, low, 0, low, False))
    return answers


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, q = next(data), next(data)
    load = [next(data) for _ in range(n)]
    ops = []
    for _ in range(q):
        t = next(data)
        l, r = next(data), next(data)
        ops.append((t, l, r, next(data) if t in (1, 2) else 0))
    for line in peak_recorder(n, load, ops):
        print(line)


main()

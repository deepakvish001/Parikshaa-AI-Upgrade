import sys


def heat_loss(n, res, cur, ops):
    # ops[i] = (t, l, r, x): t = 1 adds x to the current of sections l..r, t = 2 asks for the heat of l..r.
    base = [0] * (4 * n)
    flow = [0] * (4 * n)
    heat = [0] * (4 * n)
    wait = [0] * (4 * n)

    def pull(v):
        flow[v] = flow[2 * v] + flow[2 * v + 1]
        heat[v] = heat[2 * v] + heat[2 * v + 1]

    def build(v, lo, hi):
        if lo == hi:
            base[v] = res[lo - 1]
            flow[v] = res[lo - 1] * cur[lo - 1]
            heat[v] = flow[v] * cur[lo - 1]
            return
        mid = (lo + hi) // 2
        build(2 * v, lo, mid)
        build(2 * v + 1, mid + 1, hi)
        base[v] = base[2 * v] + base[2 * v + 1]
        pull(v)

    def change(v, x):
        heat[v] += 2 * x * flow[v] + x * x * base[v]
        flow[v] += x * base[v]
        wait[v] += x

    def push(v):
        if wait[v]:
            change(2 * v, wait[v])
            change(2 * v + 1, wait[v])
            wait[v] = 0

    def update(v, lo, hi, l, r, x):
        if l <= lo and hi <= r:
            change(v, x)
            return
        push(v)
        mid = (lo + hi) // 2
        if l <= mid:
            update(2 * v, lo, mid, l, r, x)
        if r > mid:
            update(2 * v + 1, mid + 1, hi, l, r, x)
        pull(v)

    def ask(v, lo, hi, l, r):
        if l <= lo and hi <= r:
            return heat[v]
        push(v)
        mid = (lo + hi) // 2
        total = 0
        if l <= mid:
            total += ask(2 * v, lo, mid, l, r)
        if r > mid:
            total += ask(2 * v + 1, mid + 1, hi, l, r)
        return total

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
    res = [next(data) for _ in range(n)]
    cur = [next(data) for _ in range(n)]
    ops = []
    for _ in range(q):
        t = next(data)
        l, r = next(data), next(data)
        ops.append((t, l, r, next(data) if t in (1,) else 0))
    for line in heat_loss(n, res, cur, ops):
        print(line)


main()

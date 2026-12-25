import sys


def feeder_load(n, load, on, ops):
    # ops[i] = (t, l, r, 0): t = 1 toggles switches l..r, t = 2 asks for the ON load of l..r.
    total = [0] * (4 * n)
    live = [0] * (4 * n)
    flip = [0] * (4 * n)

    def build(v, lo, hi):
        if lo == hi:
            total[v] = load[lo - 1]
            live[v] = load[lo - 1] * on[lo - 1]
            return
        mid = (lo + hi) // 2
        build(2 * v, lo, mid)
        build(2 * v + 1, mid + 1, hi)
        total[v] = total[2 * v] + total[2 * v + 1]
        live[v] = live[2 * v] + live[2 * v + 1]

    def press(v):
        live[v] = total[v] - live[v]
        flip[v] ^= 1

    def push(v):
        if flip[v]:
            press(2 * v)
            press(2 * v + 1)
            flip[v] = 0

    def toggle(v, lo, hi, l, r):
        if l <= lo and hi <= r:
            press(v)
            return
        push(v)
        mid = (lo + hi) // 2
        if l <= mid:
            toggle(2 * v, lo, mid, l, r)
        if r > mid:
            toggle(2 * v + 1, mid + 1, hi, l, r)
        live[v] = live[2 * v] + live[2 * v + 1]

    def ask(v, lo, hi, l, r):
        if l <= lo and hi <= r:
            return live[v]
        push(v)
        mid = (lo + hi) // 2
        res = 0
        if l <= mid:
            res += ask(2 * v, lo, mid, l, r)
        if r > mid:
            res += ask(2 * v + 1, mid + 1, hi, l, r)
        return res

    build(1, 1, n)
    answers = []
    for op in ops:
        t, l, r, _ = op  # viz: op
        if t == 1:
            toggle(1, 1, n, l, r)
        else:
            answers.append(ask(1, 1, n, l, r))
    return answers


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, q = next(data), next(data)
    load = [next(data) for _ in range(n)]
    on = [next(data) for _ in range(n)]
    ops = []
    for _ in range(q):
        t = next(data)
        l, r = next(data), next(data)
        ops.append((t, l, r, 0))
    for line in feeder_load(n, load, on, ops):
        print(line)


main()

import sys


def car_totals(n, flow, events):
    # events: tuples (1, t, l, r, x), (2, t, l, r, v) or (3, t, l, r). Return the answers.
    size = 1
    while size < n:
        size *= 2
    width = [1] * (2 * size)
    top = [0] * (2 * size)
    top[size:size + n] = flow
    second = [-1] * (2 * size)      # -1: all flows of the block are equal
    many = [1] * (2 * size)
    total = top[:]
    debt = [0] * (2 * size)
    # waiting additions: to the flow and the debt of the largest group (f, d) and of the others (g, e)
    f = [0] * (2 * size)
    d = [0] * (2 * size)
    g = [0] * (2 * size)
    e = [0] * (2 * size)

    def pull(x):
        a, b = 2 * x, 2 * x + 1
        total[x] = total[a] + total[b]
        debt[x] = debt[a] + debt[b]
        if top[a] == top[b]:
            top[x] = top[a]
            many[x] = many[a] + many[b]
            second[x] = second[a] if second[a] > second[b] else second[b]
        else:
            if top[a] < top[b]:
                a, b = b, a
            top[x] = top[a]
            many[x] = many[a]
            second[x] = second[a] if second[a] > top[b] else top[b]

    def apply(x, big, big_debt, rest, rest_debt):
        c = many[x]
        o = width[x] - c
        total[x] += big * c + rest * o
        debt[x] += big_debt * c + rest_debt * o
        top[x] += big
        if o:
            second[x] += rest
        f[x] += big
        d[x] += big_debt
        g[x] += rest
        e[x] += rest_debt

    def push(x):
        if f[x] or g[x] or d[x] or e[x]:
            a, b = 2 * x, 2 * x + 1
            best = top[a] if top[a] > top[b] else top[b]
            for child in (a, b):
                if top[child] == best:
                    apply(child, f[x], d[x], g[x], e[x])
                else:
                    apply(child, g[x], e[x], g[x], e[x])
            f[x] = d[x] = g[x] = e[x] = 0

    def cap(x, lo, hi, l, r, limit, t):
        if top[x] <= limit:
            return
        if l <= lo and hi <= r and second[x] < limit:
            drop = limit - top[x]
            apply(x, drop, drop * t, 0, 0)
            return
        push(x)
        mid = (lo + hi) // 2
        if l <= mid:
            cap(2 * x, lo, mid, l, r, limit, t)
        if r > mid:
            cap(2 * x + 1, mid + 1, hi, l, r, limit, t)
        pull(x)

    def grow(x, lo, hi, l, r, v, t):
        if l <= lo and hi <= r:
            apply(x, v, v * t, v, v * t)
            return
        push(x)
        mid = (lo + hi) // 2
        if l <= mid:
            grow(2 * x, lo, mid, l, r, v, t)
        if r > mid:
            grow(2 * x + 1, mid + 1, hi, l, r, v, t)
        pull(x)

    def ask(x, lo, hi, l, r, t):
        if l <= lo and hi <= r:
            return total[x] * t - debt[x]
        push(x)
        mid = (lo + hi) // 2
        answer = 0
        if l <= mid:
            answer = ask(2 * x, lo, mid, l, r, t)
        if r > mid:
            answer += ask(2 * x + 1, mid + 1, hi, l, r, t)
        return answer

    for x in range(size - 1, 0, -1):
        width[x] = 2 * width[2 * x]
        pull(x)
    out = []
    for event in events:
        kind, t, l, r = event[:4]  # viz: event
        if kind == 1:
            cap(1, 1, size, l, r, event[4], t)
        elif kind == 2:
            grow(1, 1, size, l, r, event[4], t)
        else:
            out.append(ask(1, 1, size, l, r, t))
    return out


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    k, g, q = data[:3]
    n = k * g
    flow = [data[3 + i // g] for i in range(n)]
    at = 3 + k
    events = []
    for _ in range(q):
        size = 4 if data[at] == 3 else 5
        events.append(tuple(data[at:at + size]))
        at += size
    print("\n".join(map(str, car_totals(n, flow, events))))


main()

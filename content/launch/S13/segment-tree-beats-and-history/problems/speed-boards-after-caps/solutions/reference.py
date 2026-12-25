import sys


def speed_boards(n, limit, steps):
    # steps: tuples (1, l, r, x), (2, l, r, v) or (3, l, r). Return the list of answers.
    size = 1
    while size < n:
        size *= 2
    top = [0] * (2 * size)
    top[size:size + n] = limit
    second = [-1] * (2 * size)    # -1: all limits of the block are equal
    first = top[:]
    last = top[:]
    changes = [0] * (2 * size)
    big = [0] * (2 * size)        # waiting change of the largest limits
    rest = [0] * (2 * size)       # waiting change of all others

    def pull(x):
        a, b = 2 * x, 2 * x + 1
        first[x] = first[a]
        last[x] = last[b]
        changes[x] = changes[a] + changes[b] + (last[a] != first[b])
        if top[a] == top[b]:
            top[x] = top[a]
            second[x] = second[a] if second[a] > second[b] else second[b]
        else:
            if top[a] < top[b]:
                a, b = b, a
            top[x] = top[a]
            second[x] = second[a] if second[a] > top[b] else top[b]

    def apply(x, up, other):
        old = top[x]
        first[x] += up if first[x] == old else other
        last[x] += up if last[x] == old else other
        top[x] = old + up
        if second[x] >= 0:
            second[x] += other
        big[x] += up
        rest[x] += other

    def push(x):
        up, other = big[x], rest[x]
        if up or other:
            a, b = 2 * x, 2 * x + 1
            left, right = top[a], top[b]
            apply(a, up if left >= right else other, other)
            apply(b, up if right >= left else other, other)
            big[x] = rest[x] = 0

    def cap(x, lo, hi, l, r, value):
        if top[x] <= value:
            return
        if l <= lo and hi <= r and second[x] < value:
            apply(x, value - top[x], 0)
            return
        push(x)
        mid = (lo + hi) // 2
        if l <= mid:
            cap(2 * x, lo, mid, l, r, value)
        if r > mid:
            cap(2 * x + 1, mid + 1, hi, l, r, value)
        pull(x)

    def lift(x, lo, hi, l, r, value):
        if l <= lo and hi <= r:
            apply(x, value, value)
            return
        push(x)
        mid = (lo + hi) // 2
        if l <= mid:
            lift(2 * x, lo, mid, l, r, value)
        if r > mid:
            lift(2 * x + 1, mid + 1, hi, l, r, value)
        pull(x)

    def ask(x, lo, hi, l, r):
        # (first limit, last limit, changes) of the part of the block inside l..r
        if l <= lo and hi <= r:
            return first[x], last[x], changes[x]
        push(x)
        mid = (lo + hi) // 2
        if r <= mid:
            return ask(2 * x, lo, mid, l, r)
        if l > mid:
            return ask(2 * x + 1, mid + 1, hi, l, r)
        a, b, c = ask(2 * x, lo, mid, l, r)
        d, e, f = ask(2 * x + 1, mid + 1, hi, l, r)
        return a, e, c + f + (b != d)

    for x in range(size - 1, 0, -1):
        pull(x)
    out = []
    for step in steps:
        kind, l, r = step[:3]  # viz: step
        if kind == 1:
            cap(1, 1, size, l, r, step[3])
        elif kind == 2:
            lift(1, 1, size, l, r, step[3])
        else:
            out.append(ask(1, 1, size, l, r)[2] + 1)
    return out


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    k, g, q = data[:3]
    n = k * g
    limit = [data[3 + i // g] for i in range(n)]
    at = 3 + k
    steps = []
    for _ in range(q):
        size = 3 if data[at] == 3 else 4
        steps.append(tuple(data[at:at + size]))
        at += size
    print("\n".join(map(str, speed_boards(n, limit, steps))))


main()

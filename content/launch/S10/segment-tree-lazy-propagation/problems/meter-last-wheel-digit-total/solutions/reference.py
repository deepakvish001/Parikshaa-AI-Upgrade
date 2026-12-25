import sys


def dial_sum(n, dial, ops):
    # ops[i] = (t, l, r, k): t = 1 adds k units to meters l..r, t = 2 asks for the digit total of l..r.
    # the ten counts of a node are packed into one number, 17 bits for each digit
    full = (1 << 170) - 1
    count = [0] * (4 * n)
    shift = [0] * (4 * n)

    def build(v, lo, hi):
        if lo == hi:
            count[v] = 1 << (17 * dial[lo - 1])
            return
        mid = (lo + hi) // 2
        build(2 * v, lo, mid)
        build(2 * v + 1, mid + 1, hi)
        count[v] = count[2 * v] + count[2 * v + 1]

    def turn(v, k):
        c = count[v]
        count[v] = ((c << (17 * k)) | (c >> (17 * (10 - k)))) & full
        shift[v] = (shift[v] + k) % 10

    def push(v):
        if shift[v]:
            turn(2 * v, shift[v])
            turn(2 * v + 1, shift[v])
            shift[v] = 0

    def update(v, lo, hi, l, r, k):
        if l <= lo and hi <= r:
            turn(v, k)
            return
        push(v)
        mid = (lo + hi) // 2
        if l <= mid:
            update(2 * v, lo, mid, l, r, k)
        if r > mid:
            update(2 * v + 1, mid + 1, hi, l, r, k)
        count[v] = count[2 * v] + count[2 * v + 1]

    def ask(v, lo, hi, l, r):
        if l <= lo and hi <= r:
            return count[v]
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
        t, l, r, k = op  # viz: op
        if t == 1:
            update(1, 1, n, l, r, k % 10)
        else:
            c = ask(1, 1, n, l, r)
            answers.append(sum(d * ((c >> (17 * d)) & 131071) for d in range(10)))
    return answers


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, q = next(data), next(data)
    dial = [next(data) for _ in range(n)]
    ops = []
    for _ in range(q):
        t = next(data)
        l, r = next(data), next(data)
        ops.append((t, l, r, next(data) if t in (1,) else 0))
    for line in dial_sum(n, dial, ops):
        print(line)


main()

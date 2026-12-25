import sys


def noted_counts(n, temp, ops):
    # ops holds (1, l, r, x) or (2, l, r). Return the count of every walk.
    top = [0] * (4 * n)
    right = [0] * (4 * n)
    add = [0] * (4 * n)

    def push(node):
        x = add[node]
        if x:
            for child in (2 * node, 2 * node + 1):
                top[child] += x
                add[child] += x
            add[node] = 0

    def beat(node, lo, hi, bar):
        total = 0
        while True:
            if top[node] <= bar:
                return total
            if lo == hi:
                return total + 1
            push(node)
            mid = (lo + hi) // 2
            if top[2 * node] <= bar:
                node, lo = 2 * node + 1, mid + 1
            else:
                total += right[node]
                node, hi = 2 * node, mid

    def pull(node, lo, mid, hi):
        a, b = top[2 * node], top[2 * node + 1]
        top[node] = a if a > b else b
        right[node] = beat(2 * node + 1, mid + 1, hi, a)

    def build(node, lo, hi):
        if lo == hi:
            top[node] = temp[lo]
            return
        mid = (lo + hi) // 2
        build(2 * node, lo, mid)
        build(2 * node + 1, mid + 1, hi)
        pull(node, lo, mid, hi)

    def update(node, lo, hi, l, r, x):
        if l <= lo and hi <= r:
            top[node] += x
            add[node] += x
            return
        push(node)
        mid = (lo + hi) // 2
        if l <= mid:
            update(2 * node, lo, mid, l, r, x)
        if r > mid:
            update(2 * node + 1, mid + 1, hi, l, r, x)
        top[node] = max(top[2 * node], top[2 * node + 1])

    hottest = 0
    noted = 0

    def walk(node, lo, hi, l, r):
        nonlocal hottest, noted
        if l <= lo and hi <= r:
            noted += beat(node, lo, hi, hottest)
            hottest = max(hottest, top[node])
            return
        push(node)
        mid = (lo + hi) // 2
        if l <= mid:
            walk(2 * node, lo, mid, l, r)
        if r > mid:
            walk(2 * node + 1, mid + 1, hi, l, r)

    build(1, 0, n - 1)
    out = []
    for op in ops:
        kind, l, r = op[0], op[1] - 1, op[2] - 1
        if kind == 1:
            update(1, 0, n - 1, l, r, op[3])  # viz: heat
        else:
            hottest, noted = -10**18, 0
            walk(1, 0, n - 1, l, r)
            out.append(noted)  # viz: walk
    return out


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, q = next(data), next(data)
    temp = [next(data) for _ in range(n)]
    ops = []
    for _ in range(q):
        kind = next(data)
        ops.append((kind, *[next(data) for _ in range(3 if kind == 1 else 2)]))
    print(*noted_counts(n, temp, ops), sep="\n")


main()

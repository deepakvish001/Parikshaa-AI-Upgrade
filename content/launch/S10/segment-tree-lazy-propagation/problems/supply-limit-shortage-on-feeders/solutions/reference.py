import sys
from bisect import bisect_right


def shortage(n, demand, ops):
    # ops[i] is [type, l, r, v]. Return the answers of the type 2 operations.
    size = 4 * n
    ordered = [None] * size
    prefix = [None] * size
    total = [0] * size
    tag = [-1] * size

    def build(node, lo, hi):
        if lo == hi:
            ordered[node] = [demand[lo - 1]]
        else:
            mid = (lo + hi) // 2
            build(2 * node, lo, mid)
            build(2 * node + 1, mid + 1, hi)
            ordered[node] = sorted(ordered[2 * node] + ordered[2 * node + 1])
        running = [0]
        for value in ordered[node]:
            running.append(running[-1] + value)
        prefix[node] = running

    def apply(node, v):
        items = ordered[node]
        k = bisect_right(items, v)
        total[node] = prefix[node][-1] - prefix[node][k] - v * (len(items) - k)
        tag[node] = v

    def push(node):
        if tag[node] >= 0:
            apply(2 * node, tag[node])
            apply(2 * node + 1, tag[node])
            tag[node] = -1

    def update(node, lo, hi, l, r, v):
        if l <= lo and hi <= r:
            apply(node, v)
            return
        push(node)
        mid = (lo + hi) // 2
        if l <= mid:
            update(2 * node, lo, mid, l, r, v)
        if r > mid:
            update(2 * node + 1, mid + 1, hi, l, r, v)
        total[node] = total[2 * node] + total[2 * node + 1]

    def ask(node, lo, hi, l, r):
        if l <= lo and hi <= r:
            return total[node]
        push(node)
        mid = (lo + hi) // 2
        got = 0
        if l <= mid:
            got = ask(2 * node, lo, mid, l, r)
        if r > mid:
            got += ask(2 * node + 1, mid + 1, hi, l, r)
        return got

    build(1, 1, n)
    answers = []
    for kind, l, r, v in ops:
        if kind == 1:
            update(1, 1, n, l, r, v)  # viz: cover
        else:
            answers.append(ask(1, 1, n, l, r))  # viz: ask
    return answers


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    demand = [int(x) for x in data[2:n + 2]]
    at = n + 2
    ops = []
    for _ in range(q):
        kind, l, r = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        v = 0
        if kind == 1:
            v = int(data[at])
            at += 1
        ops.append([kind, l, r, v])
    print("\n".join(map(str, shortage(n, demand, ops))))


main()

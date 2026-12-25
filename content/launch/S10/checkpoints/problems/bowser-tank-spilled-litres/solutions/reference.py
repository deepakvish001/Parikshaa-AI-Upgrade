import sys


def tank_log(C, d, ops):
    # ops holds (1, i, v) or (2, l, r, x). Return a list of (level, spilled), one for each kind 2.
    size = 1
    while size < len(d):
        size *= 2

    # a block: (shift, floor, ceiling, spill from 0, spill from C)
    def leaf(v):
        return (v, min(C, max(0, v)), min(C, max(0, C + v)), max(0, v - C), max(0, v))

    def run(node, x):
        shift, floor, ceiling, empty, full = node
        spill = empty + max(0, x - (C - (full - empty)))
        return min(ceiling, max(floor, x + shift)), spill

    def join(a, b):
        low_level, low_spill = run(a, 0)
        high_level, high_spill = run(a, C)
        return (
            a[0] + b[0],
            run(b, a[1])[0],
            run(b, a[2])[0],
            low_spill + run(b, low_level)[1],
            high_spill + run(b, high_level)[1],
        )

    tree = [leaf(0)] * (2 * size)
    for i, v in enumerate(d):
        tree[size + i] = leaf(v)
    for node in range(size - 1, 0, -1):
        tree[node] = join(tree[2 * node], tree[2 * node + 1])

    answers = []
    for op in ops:
        if op[0] == 1:
            node = size + op[1] - 1
            tree[node] = leaf(op[2])
            node //= 2
            while node:
                tree[node] = join(tree[2 * node], tree[2 * node + 1])
                node //= 2
            continue
        _, l, r, x = op
        left, right = [], []
        a, b = size + l - 1, size + r
        while a < b:
            if a & 1:
                left.append(a)
                a += 1
            if b & 1:
                b -= 1
                right.append(b)
            a //= 2
            b //= 2
        total = 0
        for node in left + right[::-1]:
            x, spill = run(tree[node], x)
            total += spill  # viz: block
        answers.append((x, total))
    return answers


def main():
    data = iter(map(int, sys.stdin.buffer.read().split()))
    n, q, C = next(data), next(data), next(data)
    d = [next(data) for _ in range(n)]
    ops = []
    for _ in range(q):
        kind = next(data)
        if kind == 1:
            ops.append((1, next(data), next(data)))
        else:
            ops.append((2, next(data), next(data), next(data)))
    for level, spilled in tank_log(C, d, ops):
        print(level, spilled)


main()

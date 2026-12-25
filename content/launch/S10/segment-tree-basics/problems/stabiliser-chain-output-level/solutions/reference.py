import sys


def output_levels(shift, base, events):
    # events: list of (type, i or l, x or r, y or v). Return the answers of type 2.
    n = len(shift)
    size = 1
    while size < n:
        size *= 2
    add = [0] * (2 * size)
    low = [-10**18] * (2 * size)
    add[size:size + n] = shift
    low[size:size + n] = base

    def pull(v):
        f, g = 2 * v, 2 * v + 1
        add[v] = add[f] + add[g]
        low[v] = max(low[f] + add[g], low[g])

    for v in range(size - 1, 0, -1):
        pull(v)

    answers = []
    for kind, i, x, y in events:
        if kind == 1:
            v = size + i - 1
            add[v], low[v] = x, y
            while v > 1:
                v //= 2
                pull(v)  # viz: pull
            continue
        left, right = [], []
        lo, hi = size + i - 1, size + x
        while lo < hi:
            if lo & 1:
                left.append(lo)
                lo += 1
            if hi & 1:
                hi -= 1
                right.append(hi)
            lo //= 2
            hi //= 2
        level = y
        for v in left + right[::-1]:
            level = max(level + add[v], low[v])  # viz: apply
        answers.append(level)
    return answers


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, q = d[0], d[1]
    shift = d[2:2 + n]
    base = d[2 + n:2 + 2 * n]
    p = 2 + 2 * n
    events = [tuple(d[j:j + 4]) for j in range(p, p + 4 * q, 4)]
    for a in output_levels(shift, base, events):
        print(a)


main()

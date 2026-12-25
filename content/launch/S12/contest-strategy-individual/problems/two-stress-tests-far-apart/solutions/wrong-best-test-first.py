import sys


def most_broken(total, gap, a, b):
    size = 1
    while size < total:
        size *= 2
    starts = [[] for _ in range(total + 1)]
    ends = [[] for _ in range(total + 1)]
    diff = [0] * (total + 1)
    for lo, rest in zip(a, b):
        left, right = lo + 1, total - rest - 1
        if left <= right:
            starts[left].append(left)
            ends[right + 1].append(left)
            diff[left] += 1
            diff[right + 1] -= 1
    cover = [0] * total
    for x in range(1, total):
        cover[x] = cover[x - 1] + diff[x]
    tree = [0] * (2 * size)
    lazy = [0] * (2 * size)
    tree[size:size + total] = cover
    for v in range(size - 1, 0, -1):
        tree[v] = max(tree[2 * v], tree[2 * v + 1])

    def add_from(left, d):
        v = size + left
        tree[v] += d
        while v > 1:
            if not v & 1:
                tree[v + 1] += d
                lazy[v + 1] += d
            v >>= 1
            x, y = tree[2 * v], tree[2 * v + 1]
            tree[v] = (x if x > y else y) + lazy[v]

    first = max(range(1, total), key=cover.__getitem__)
    ranges = [(l + 1, total - r - 1) for l, r in zip(a, b) if l + 1 <= total - r - 1]
    rest = [0] * (total + 1)
    for l, r in ranges:
        if not l <= first <= r:
            rest[l] += 1
            rest[r + 1] -= 1
    run, second = 0, 0
    for x in range(1, total):
        run += rest[x]
        if abs(x - first) >= gap:
            second = max(second, run)
    if first - gap >= 1 or first + gap <= total - 1:
        return cover[first] + second
    best = 0
    for x in range(1, total):
        for left in starts[x]:
            add_from(left, -1)
        for left in ends[x]:
            add_from(left, 1)
        if x > gap:
            v = size + x - gap
            other = tree[v]
            while v > 1:
                if v & 1 and tree[v - 1] > other:
                    other = tree[v - 1]
                v >>= 1
                other += lazy[v]
            if cover[x] + other > best:
                best = cover[x] + other
        here = (x, cover[x], best)  # viz: point
    return best


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, total, gap = data[:3]
    print(most_broken(total, gap, data[3::2], data[4::2]))


main()

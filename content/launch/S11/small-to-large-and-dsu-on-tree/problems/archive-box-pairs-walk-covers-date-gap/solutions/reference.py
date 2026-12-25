import sys


def far_enough_pairs(n, parent, year):
    # parent and year are 1-indexed; parent[1] is 0. Return the counts for racks 1..n.
    depth = [0] * (n + 1)
    size = [1] * (n + 1)
    heavy = [0] * (n + 1)
    below = [[] for _ in range(n + 1)]
    for v in range(2, n + 1):
        depth[v] = depth[parent[v]] + 1
    for v in range(n, 1, -1):
        p = parent[v]
        size[p] += size[v]
        below[p].append(v)
        if heavy[p] == 0 or size[v] > size[heavy[p]]:
            heavy[p] = v
    start = [0] * (n + 1)
    free = [0] * (n + 1)
    order = [0] * n
    for v in range(1, n + 1):
        p = parent[v]
        if v > 1:
            if heavy[p] == v:
                start[v] = start[p] + 1
            else:
                start[v] = free[p]
                free[p] += size[v]
        free[v] = start[v] + 1 + (size[heavy[v]] if heavy[v] else 0)
        order[start[v]] = v
    shift, limit = n, 2 * n + 100000
    low = [0] * (limit + 1)   # keys year - depth
    high = [0] * (limit + 1)  # keys year + depth

    def change(tree, key, step):
        while key <= limit:
            tree[key] += step
            key += key & -key

    def below_or_at(tree, key):
        total = 0
        while key > 0:
            total += tree[key]
            key &= key - 1
        return total

    def put(x, step):
        change(low, year[x] - depth[x] + shift, step)
        change(high, year[x] + depth[x] + shift, step)

    held = 0

    def good(b, turn):
        over = held - below_or_at(low, year[b] + depth[b] - 2 * turn + shift)
        under = below_or_at(high, year[b] - depth[b] + 2 * turn - 1 + shift)
        return held - over - under

    answer = [0] * (n + 1)
    for first in range(n - 1, -1, -1):
        head = order[first]
        if head > 1 and heavy[parent[head]] == head:
            continue
        last = first
        while heavy[order[last]]:
            last += 1
        held = 0
        for at in range(last, first - 1, -1):
            v = order[at]
            turn = depth[v]
            answer[v] += good(v, turn)
            put(v, 1)
            held += 1
            for c in below[v]:
                if c == heavy[v]:
                    continue
                branch = order[start[c]:start[c] + size[c]]
                for b in branch:
                    answer[v] += good(b, turn)  # viz: ask
                for b in branch:
                    put(b, 1)
                held += size[c]
        for k in range(first, first + size[head]):
            put(order[k], -1)  # viz: clear
    for v in range(n, 1, -1):
        answer[parent[v]] += answer[v]
    return answer[1:]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    parent = [0, 0] + data[1:n]
    year = [0] + data[n:]
    print(*far_enough_pairs(n, parent, year))


main()

import sys


def add_trips(n, src, dst):
    # src[i] -> dst[i] are the transfers. Return the extra trips as (start, end) pairs.
    balance = [0] * (n + 1)
    parent = list(range(n + 1))

    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    for a, b in zip(src, dst):
        balance[a] += 1
        balance[b] -= 1
        parent[find(a)] = find(b)
    used = [False] * (n + 1)
    for a in src:
        used[a] = True
    for b in dst:
        used[b] = True
    needs_start, needs_end = {}, {}
    order = []
    for x in range(1, n + 1):
        if used[x]:
            root = find(x)
            if root not in needs_start:
                needs_start[root], needs_end[root] = [], []
                order.append((root, x))
            needs_start[root] += [x] * max(0, -balance[x])
            needs_end[root] += [x] * max(0, balance[x])
    extra = []
    starts, ends = [], []
    order = [(r, s) for r, s in order if needs_start[r] or len(order) == 1] + []
    if len(order) > 1:
        for i, (root, some) in enumerate(order):
            nxt, other = order[(i + 1) % len(order)]
            a = needs_start[root].pop() if needs_start[root] else some
            b = needs_end[nxt].pop() if needs_end[nxt] else other
            extra.append((a, b))  # viz: ring
    for root, some in order:
        starts += needs_start[root]
        ends += needs_end[root]
    for a, b in zip(starts, ends):
        extra.append((a, b))  # viz: pair
    return extra


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    src = data[2::2][:m]
    dst = data[3::2][:m]
    extra = add_trips(n, src, dst)
    print(len(extra))
    for a, b in extra:
        print(a, b)


main()

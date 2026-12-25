import sys


def fly_probes(n, a, links, ops):
    # a[1..n]; ops hold (1, x, v) or (2, u, v, c, s). Return one number for each type 2.
    near = [[] for _ in range(n + 1)]
    for u, v in links:
        near[u].append(v)
        near[v].append(u)
    parent, depth = [0] * (n + 1), [0] * (n + 1)
    order = [1]
    for x in order:
        for y in near[x]:
            if y != parent[x]:
                parent[y] = x
                depth[y] = depth[x] + 1
                order.append(y)
    below, heavy = [1] * (n + 1), [0] * (n + 1)
    for x in reversed(order[1:]):
        p = parent[x]
        below[p] += below[x]
        if not heavy[p] or below[x] > below[heavy[p]]:
            heavy[p] = x
    top, place, who = [0] * (n + 1), [0] * (n + 1), []
    for x in order:
        if x == 1 or heavy[parent[x]] != x:
            y = x
            while y:
                top[y], place[y] = x, len(who)
                who.append(y)
                y = heavy[y]
    size = 1
    while size < n:
        size *= 2
    empty = (0, 0, 0, 0)  # total, lowest, highest, largest fall
    down = [empty] * (2 * size)  # positions read left to right
    up = [empty] * (2 * size)  # positions read right to left

    def join(f, g):
        total, low, high, fall = f
        t2, l2, h2, d2 = g
        return (total + t2, min(low, total + l2), max(high, total + h2),
                max(fall, d2, high - total - l2))

    def pull(i):
        down[i] = join(down[2 * i], down[2 * i + 1])
        up[i] = join(up[2 * i + 1], up[2 * i])

    for i, x in enumerate(who):
        down[size + i] = up[size + i] = (a[x], a[x], a[x], 0)
    for i in range(size - 1, 0, -1):
        pull(i)

    def cover(lo, hi):
        left, right = [], []
        lo += size
        hi += size + 1
        while lo < hi:
            if lo & 1:
                left.append(lo)
                lo += 1
            if hi & 1:
                hi -= 1
                right.append(hi)
            lo >>= 1
            hi >>= 1
        return left + right[::-1]

    answers = []
    for op in ops:
        if op[0] == 1:
            _, x, value = op
            i = size + place[x]
            down[i] = up[i] = (value, value, value, 0)
            i //= 2
            while i:
                pull(i)
                i //= 2
            continue
        _, u, v, c, charge = op
        rising, falling = [], []
        while top[u] != top[v]:
            if depth[top[u]] >= depth[top[v]]:
                rising.append((place[top[u]], place[u]))
                u = parent[top[u]]
            else:
                falling.append((place[top[v]], place[v]))
                v = parent[top[v]]
        steps = []
        if place[u] >= place[v]:
            rising.append((place[v], place[u]))
        else:
            falling.append((place[u], place[v]))
        for lo, hi in rising:
            steps.extend((node, True) for node in reversed(cover(lo, hi)))
        for lo, hi in reversed(falling):
            steps.extend((node, False) for node in cover(lo, hi))
        for node, backwards in steps:
            table = down
            backwards = False
            total, low, high, fall = table[node]
            if charge + low >= 0 and fall <= c:
                charge = min(charge + total, c + total - high)  # viz: pass
                continue
            while node < size:
                first = 2 * node + 1 if backwards else 2 * node
                total, low, high, fall = table[first]
                if charge + low >= 0 and fall <= c:
                    charge = min(charge + total, c + total - high)
                    node = first ^ 1
                else:
                    node = first
            charge = -who[node - size]  # viz: die
            break
        answers.append(charge)
    return answers


def main():
    data = iter(int(x) for x in sys.stdin.read().split())
    n, count = next(data), next(data)
    a = [0] + [next(data) for _ in range(n)]
    links = [(next(data), next(data)) for _ in range(n - 1)]
    ops = []
    for _ in range(count):
        kind = next(data)
        ops.append((kind, *(next(data) for _ in range(2 if kind == 1 else 4))))
    print(*fly_probes(n, a, links, ops), sep="\n")


main()

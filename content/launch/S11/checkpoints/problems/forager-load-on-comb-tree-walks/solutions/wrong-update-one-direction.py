import sys


def forager_loads(n, c, a, edges, ops):
    # a[v] for v = 1..n. ops holds (1, v, d) or (2, u, v, x).
    near = [[] for _ in range(n + 1)]
    for u, v in edges:
        near[u].append(v)
        near[v].append(u)
    par = [0] * (n + 1)
    depth = [0] * (n + 1)
    order = [1]
    for v in order:
        for w in near[v]:
            if w != par[v]:
                par[w] = v
                depth[w] = depth[v] + 1
                order.append(w)
    weight = [1] * (n + 1)
    heavy = [0] * (n + 1)
    for v in reversed(order[1:]):
        p = par[v]
        weight[p] += weight[v]
        if not heavy[p] or weight[v] > weight[heavy[p]]:
            heavy[p] = v
    head = [0] * (n + 1)
    pos = [0] * (n + 1)
    used = 0
    for v in order:
        if v == 1 or heavy[par[v]] != v:
            w = v
            while w:
                head[w] = v
                pos[w] = used
                used += 1
                w = heavy[w]

    base = 1
    while base < n:
        base *= 2
    fwd = [(0, 0, c)] * (2 * base)
    bwd = [(0, 0, c)] * (2 * base)

    def join(f, g):
        add, lo, hi = g
        low = f[1] + add
        high = f[2] + add
        low = lo if low < lo else hi if low > hi else low
        high = lo if high < lo else hi if high > hi else high
        return (f[0] + add, low, high)

    def pull(i):
        fwd[i] = join(fwd[2 * i], fwd[2 * i + 1])
        bwd[i] = join(bwd[2 * i + 1], bwd[2 * i]) if building else bwd[i]

    for v in range(1, n + 1):
        fwd[base + pos[v]] = bwd[base + pos[v]] = (a[v], 0, c)
    building = True
    for i in range(base - 1, 0, -1):
        pull(i)
    building = False

    def run(left, right, x, backward):
        l, r = left + base, right + base + 1
        first, last = [], []
        while l < r:
            if l & 1:
                first.append(l)
                l += 1
            if r & 1:
                r -= 1
                last.append(r)
            l //= 2
            r //= 2
        nodes = last + first[::-1] if backward else first + last[::-1]
        table = bwd if backward else fwd
        for i in nodes:
            add, lo, hi = table[i]
            x += add
            x = lo if x < lo else hi if x > hi else x
        return x

    answers = []
    for op in ops:
        if op[0] == 1:
            i = base + pos[op[1]]
            fwd[i] = bwd[i] = (op[2], 0, c)
            while i > 1:  # viz: update
                i //= 2
                pull(i)
            continue
        _, u, v, x = op
        down = []
        while head[u] != head[v]:
            if depth[head[u]] >= depth[head[v]]:
                x = run(pos[head[u]], pos[u], x, True)
                u = par[head[u]]
            else:
                down.append((pos[head[v]], pos[v]))
                v = par[head[v]]
        if pos[u] >= pos[v]:
            x = run(pos[v], pos[u], x, True)  # viz: upward
        else:
            x = run(pos[u], pos[v], x, False)  # viz: downward
        for left, right in reversed(down):
            x = run(left, right, x, False)
        answers.append(x)
    return answers


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    n, c, q = data[0], data[1], data[2]
    a = [0] + data[3:3 + n]
    at = 3 + n
    edges = []
    for _ in range(n - 1):
        edges.append((data[at], data[at + 1]))
        at += 2
    ops = []
    for _ in range(q):
        size = 3 if data[at] == 1 else 4
        ops.append(tuple(data[at:at + size]))
        at += size
    for load in forager_loads(n, c, a, edges, ops):
        print(load)


main()

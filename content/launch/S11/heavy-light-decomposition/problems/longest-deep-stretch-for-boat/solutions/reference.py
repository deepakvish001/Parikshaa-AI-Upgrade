import sys


def decompose(n, parent):
    size = [0] + [1] * n
    heavy = [0] * (n + 1)
    for v in range(n, 1, -1):
        p = parent[v]
        size[p] += size[v]
        if size[v] > size[heavy[p]]:
            heavy[p] = v
    depth = [0] * (n + 1)
    top = [1] * (n + 1)
    pos = [1] * (n + 1)
    free = [0] * (n + 1)
    free[1] = 2 + size[heavy[1]]
    for v in range(2, n + 1):
        p = parent[v]
        depth[v] = depth[p] + 1
        if heavy[p] == v:
            pos[v] = pos[p] + 1
            top[v] = top[p]
        else:
            pos[v] = free[p]
            free[p] += size[v]
            top[v] = v
        free[v] = pos[v] + 1 + size[heavy[v]]
    return size, heavy, depth, top, pos


def meet(u, v, parent, depth, top):
    while top[u] != top[v]:
        if depth[top[u]] < depth[top[v]]:
            u, v = v, u
        u = parent[top[u]]
    return u if depth[u] < depth[v] else v


def longest_stretch(n, parent, depth_of, queries):
    # parent[i] and depth_of[i] for i = 2..n. Each query is (u, v, d).
    size, heavy, level, top, pos = decompose(n, parent)
    base = 1
    while base <= n:
        base *= 2
    length = [1] * (2 * base)
    for i in range(base - 1, 0, -1):
        length[i] = 2 * length[2 * i]
    pre = [0] * (2 * base)
    suf = [0] * (2 * base)
    best = [0] * (2 * base)

    def switch_on(p):
        i = base + p
        pre[i] = suf[i] = best[i] = 1
        i >>= 1
        while i:
            a = 2 * i
            b = a + 1
            pre[i] = pre[a] if pre[a] < length[a] else length[a] + pre[b]
            suf[i] = suf[b] if suf[b] < length[b] else length[b] + suf[a]
            top_run = suf[a] + pre[b]
            if best[a] > top_run:
                top_run = best[a]
            best[i] = best[b] if best[b] > top_run else top_run
            i >>= 1

    canals = sorted(range(2, n + 1), key=lambda v: -depth_of[v])
    answers = [0] * len(queries)
    at = 0
    for k in sorted(range(len(queries)), key=lambda j: -queries[j][2]):
        u, v, d = queries[k]
        while at < n - 1 and depth_of[canals[at]] >= d:
            switch_on(pos[canals[at]])
            at += 1
        rising, falling = [], []
        while top[u] != top[v]:
            if level[top[u]] >= level[top[v]]:
                rising.append((pos[top[u]], pos[u]))
                u = parent[top[u]]
            else:
                falling.append((pos[top[v]], pos[v]))
                v = parent[top[v]]
        if level[u] >= level[v]:
            rising.append((pos[v] + 1, pos[u]))
        else:
            falling.append((pos[u] + 1, pos[v]))
        falling.reverse()
        run = most = 0
        for blocks, up in ((rising, True), (falling, False)):
            for low, high in blocks:
                early, late = [], []
                left, right = low + base, high + base + 1
                while left < right:
                    if left & 1:
                        early.append(left)
                        left += 1
                    if right & 1:
                        right -= 1
                        late.append(right)
                    left >>= 1
                    right >>= 1
                late.reverse()
                nodes = early + late
                if up:
                    nodes.reverse()
                for i in nodes:
                    head, tail = (suf[i], pre[i]) if up else (pre[i], suf[i])
                    most = max(most, run + head, best[i])
                    run = run + length[i] if tail == length[i] else tail
        answers[k] = most  # viz: ask
    return answers


def main():
    data = iter(map(int, sys.stdin.buffer.read().split()))
    n, q = next(data), next(data)
    parent = [0, 0] + [next(data) for _ in range(n - 1)]
    depth = [0, 0] + [next(data) for _ in range(n - 1)]
    queries = [(next(data), next(data), next(data)) for _ in range(q)]
    for answer in longest_stretch(n, parent, depth, queries):
        print(answer)


main()

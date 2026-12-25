import sys
from bisect import bisect_left, bisect_right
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


def kth_gates(n, parent, crop, queries):
    # parent[i] for i = 2..n and crop[i] for i = 1..n. Each query is (a, b, c, k).
    size, heavy, depth, top, pos = decompose(n, parent)
    gate = [0] * (n + 1)
    for v in range(1, n + 1):
        gate[pos[v]] = v
    spots = [[] for _ in range(n + 1)]
    for p in range(1, n + 1):
        spots[crop[gate[p]]].append(p)
    answers = []
    for a, b, c, k in queries:
        rising, falling = [], []
        u, v = a, b
        while top[u] != top[v]:
            if depth[top[u]] >= depth[top[v]]:
                rising.append((pos[top[u]], pos[u]))
                u = parent[top[u]]
            else:
                falling.append((pos[top[v]], pos[v]))
                v = parent[top[v]]
        if depth[u] >= depth[v]:
            rising.append((pos[v], pos[u]))
            if a != v and b != v:
                falling.append((pos[v], pos[v]))
        else:
            falling.append((pos[u], pos[v]))
        falling.reverse()
        mine = spots[c]
        answer = -1
        left = k
        for blocks, up in ((rising, True), (falling, False)):
            for low, high in blocks:
                lo = bisect_left(mine, low)
                hi = bisect_right(mine, high)
                if left <= hi - lo:
                    answer = gate[mine[hi - left]] if up else gate[mine[lo + left - 1]]
                    break
                left -= hi - lo
            if answer != -1:
                break
        answers.append(answer)  # viz: ask
    return answers


def main():
    data = iter(map(int, sys.stdin.buffer.read().split()))
    n, q = next(data), next(data)
    parent = [0, 0] + [next(data) for _ in range(n - 1)]
    crop = [0] + [next(data) for _ in range(n)]
    queries = [(next(data), next(data), next(data), next(data)) for _ in range(q)]
    for answer in kth_gates(n, parent, crop, queries):
        print(answer)


main()

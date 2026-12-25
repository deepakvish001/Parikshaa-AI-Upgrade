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
    # TODO: your code here
    return []


def main():
    # read the input, solve, print
    pass


main()

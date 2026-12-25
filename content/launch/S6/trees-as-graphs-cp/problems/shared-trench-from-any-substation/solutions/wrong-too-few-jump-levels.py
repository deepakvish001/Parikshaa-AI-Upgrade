import sys


def root_tree(n, root, u, v, w=None):
    g = [[] for _ in range(n + 1)]
    for a, b, c in zip(u, v, w or [1] * len(u)):
        g[a].append((b, c))
        g[b].append((a, c))
    par = [0] * (n + 1)
    up = [0] * (n + 1)
    order = [root]
    for x in order:
        for y, c in g[x]:
            if y != par[x]:
                par[y] = x
                up[y] = c
                order.append(y)
    return order, par, up

def shared_trench(n, u, v, w, s, a, b):
    order, par, up = root_tree(n, 1, u, v, w)
    depth = [0] * (n + 1)
    dist = [0] * (n + 1)
    for x in order[1:]:
        depth[x] = depth[par[x]] + 1
        dist[x] = dist[par[x]] + up[x]
    jump = [par]
    for _ in range(11):
        last = jump[-1]
        jump.append([last[p] for p in last])

    def meet(x, y):
        if depth[x] < depth[y]:
            x, y = y, x
        gap = depth[x] - depth[y]
        for bit in range(12):
            if gap >> bit & 1:
                x = jump[bit][x]
        if x == y:
            return x
        for table in reversed(jump):
            if table[x] != table[y]:
                x, y = table[x], table[y]
        return par[x]

    def metres(x, y):
        return dist[x] + dist[y] - 2 * dist[meet(x, y)]

    answer = []
    for i in range(len(s)):
        total = metres(s[i], a[i]) + metres(s[i], b[i])
        answer.append((total - metres(a[i], b[i])) // 2)  # viz: ask
    return answer


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    end = 2 + 3 * (n - 1)
    edges = data[2:end]
    asked = data[end:]
    print(*shared_trench(n, edges[0::3], edges[1::3], edges[2::3], asked[0::3], asked[1::3], asked[2::3]), sep="\n")


main()

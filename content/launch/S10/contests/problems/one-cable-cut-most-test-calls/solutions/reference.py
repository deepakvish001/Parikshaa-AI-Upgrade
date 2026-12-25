import sys


def weakest_cable(n, cables, calls):
    # cables[e] = (u, v) is cable e + 1; calls are pairs of towers. Return (cable, lost).
    near = [[] for _ in range(n + 1)]
    for e, (u, v) in enumerate(cables):
        near[u].append((v, e))
        near[v].append((u, e))
    tin = [0] * (n + 1)
    low = [0] * (n + 1)
    parent = [0] * (n + 1)
    via = [-1] * (n + 1)
    depth = [0] * (n + 1)
    jump = [1] * (n + 1)
    order = []
    stack = [(1, iter(near[1]))]
    tin[1] = low[1] = 1
    order.append(1)
    clock = 1
    while stack:
        u, rest = stack[-1]
        for v, e in rest:
            if e == via[u]:
                continue
            if tin[v]:
                low[u] = min(low[u], tin[v])
                continue
            clock += 1
            tin[v] = low[v] = clock
            parent[v], via[v], depth[v] = u, e, depth[u] + 1
            j = jump[u]
            jump[v] = jump[j] if depth[u] - depth[j] == depth[j] - depth[jump[j]] else u
            order.append(v)
            stack.append((v, iter(near[v])))
            break
        else:
            stack.pop()
            if stack:
                p = stack[-1][0]
                low[p] = min(low[p], low[u])

    def meet(a, b):
        if depth[a] < depth[b]:
            a, b = b, a
        while depth[a] > depth[b]:
            a = jump[a] if depth[jump[a]] >= depth[b] else parent[a]
        while a != b:
            if jump[a] != jump[b]:
                a, b = jump[a], jump[b]
            else:
                a, b = parent[a], parent[b]
        return a

    inside = [0] * (n + 1)
    for a, b in calls:
        inside[a] += 1
        inside[b] += 1
        inside[meet(a, b)] -= 2
    best, lost = 0, 0
    for v in reversed(order[1:]):
        inside[parent[v]] += inside[v]
        if low[v] > tin[parent[v]]:  # viz: bridge
            e, count = via[v] + 1, inside[v]
            if count > lost or (count == lost and count and e < best):
                best, lost = e, count
    return best, lost


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, k = data[:3]
    cables = [(data[i], data[i + 1]) for i in range(3, 3 + 2 * m, 2)]
    calls = [(data[i], data[i + 1]) for i in range(3 + 2 * m, 3 + 2 * m + 2 * k, 2)]
    print(*weakest_cable(n, cables, calls))


main()

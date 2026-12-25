import sys


def vet_choices(n, u, v):
    m = len(u)
    head = [-1] * (n + 1)
    nxt = [0] * (2 * m)
    to = [0] * (2 * m)
    for i in range(m):
        for k, (x, y) in enumerate(((u[i], v[i]), (v[i], u[i]))):
            e = 2 * i + k
            to[e] = y
            nxt[e] = head[x]
            head[x] = e
    tin = [0] * (n + 1)
    low = [0] * (n + 1)
    verts = [1] * (n + 1)
    degree = [0] * (n + 1)
    for x in u + v:
        degree[x] += 1
    edges = degree[:]
    came = [-1] * (n + 1)
    root_of = [0] * (n + 1)
    clock = 0
    for root in range(1, n + 1):
        if tin[root]:
            continue
        clock += 1
        tin[root] = low[root] = clock
        root_of[root] = root
        stack = [root]
        while stack:
            x = stack[-1]
            e = head[x]
            if e >= 0:
                head[x] = nxt[e]
                y = to[e]
                if e ^ 1 == came[x]:
                    continue
                if tin[y]:
                    low[x] = min(low[x], tin[y])
                else:
                    clock += 1
                    tin[y] = low[y] = clock
                    came[y] = e
                    root_of[y] = root
                    stack.append(y)
                continue
            stack.pop()
            if stack:
                p = stack[-1]
                low[p] = min(low[p], low[x])
                verts[p] += verts[x]
                edges[p] += edges[x]
    # edges[x] is now the sum of degrees in the subtree of x
    ans = [""] * m
    for i in range(m):
        a, b = u[i], v[i]
        first = second = 1
        root = root_of[a]
        total_v, total_e = verts[root], edges[root] // 2
        child = 0
        if came[b] >> 1 == i and came[b] >= 0:
            child = b
        elif came[a] >> 1 == i and came[a] >= 0:
            child = a
        if child and total_e >= total_v:
            parent = a + b - child
            if low[child] > tin[parent]:
                inside_v = verts[child]
                inside_e = (edges[child] - 1) // 2
                below_is_tree = inside_e < inside_v
                above_is_tree = total_e - inside_e - 1 < total_v - inside_v
                give_parent = 0 if below_is_tree else 1
                give_child = 0 if above_is_tree else 1
                first, second = (give_child, give_parent) if child == a else (give_parent, give_child)
        ans[i] = f"{first}{second}"  # viz: animal
    return ans


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    u = data[2 : 2 + 2 * m : 2]
    v = data[3 : 2 + 2 * m : 2]
    print("\n".join(vet_choices(n, u, v)))


main()

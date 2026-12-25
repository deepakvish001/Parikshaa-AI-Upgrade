import sys


def cut_off(n, edges):
    # edges holds pairs (u, v): a one-way track u to v. Return a list of n numbers for villages 1..n.
    out = [[] for _ in range(n + 1)]
    for u, v in edges:
        out[u].append(v)
    index, low, comp = [0] * (n + 1), [0] * (n + 1), [-1] * (n + 1)
    pos = [0] * (n + 1)
    stack, todo, members, timer = [], [1], [], 0
    while todo:
        u = todo[-1]
        if not index[u]:
            timer += 1
            index[u] = low[u] = timer
            stack.append(u)
        if pos[u] < len(out[u]):
            v = out[u][pos[u]]
            pos[u] += 1
            if not index[v]:
                todo.append(v)
            elif comp[v] < 0:
                low[u] = min(low[u], index[v])
            continue
        todo.pop()
        if low[u] == index[u]:
            group = []
            while not group or group[-1] != u:
                x = stack.pop()
                comp[x] = len(members)
                group.append(x)
            members.append(group)
        if todo:
            low[todo[-1]] = min(low[todo[-1]], low[u])

    total = len(members)
    into = [[] for _ in range(total)]
    for u, v in edges:
        if comp[u] >= 0 and comp[u] != comp[v]:
            into[comp[v]].append(comp[u])
    par, jump, depth, value = [0] * total, [0] * total, [0] * total, [0] * total

    def meet(x, y):
        if depth[x] < depth[y]:
            x, y = y, x
        while depth[x] > depth[y]:
            x = jump[x] if depth[jump[x]] >= depth[y] else par[x]
        while x != y:
            if jump[x] != jump[y]:
                x, y = jump[x], jump[y]
            else:
                x, y = par[x], par[y]
        return x

    root = total - 1
    par[root] = jump[root] = root
    value[root] = len(members[root])
    for c in range(root - 1, -1, -1):
        p = into[c][0]
        for q in into[c]:
            p = p if p == q else root  # viz: meet
        par[c] = p
        depth[c] = depth[p] + 1
        a = jump[p]
        jump[c] = jump[a] if depth[p] - depth[a] == depth[a] - depth[jump[a]] else p
        value[c] = value[p] + len(members[c])  # viz: place
    return [value[comp[x]] if comp[x] >= 0 else 0 for x in range(1, n + 1)]


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    rest = [int(x) for x in data[2:]]
    print(*cut_off(n, list(zip(rest[0::2], rest[1::2]))))


main()

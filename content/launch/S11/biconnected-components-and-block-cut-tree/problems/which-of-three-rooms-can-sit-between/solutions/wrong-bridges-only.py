import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, m, q = next(data), next(data), next(data)
    near = [[] for _ in range(n + 1)]
    for i in range(m):
        u, v = next(data), next(data)
        near[u].append((v, i))
        near[v].append((u, i))
    disc, low, comp = [0] * (n + 1), [0] * (n + 1), [0] * (n + 1)
    disc[1] = low[1] = timer = 1
    stack, links, count = [1], [], 0
    work = [(1, 0, -1, iter(near[1]))]
    while work:
        x, up, door, rest = work[-1]
        for y, i in rest:
            if not disc[y]:
                timer += 1
                disc[y] = low[y] = timer
                stack.append(y)
                work.append((y, x, i, iter(near[y])))
                break
            if i != door:
                low[x] = min(low[x], disc[y])
        else:
            work.pop()
            if up:
                low[up] = min(low[up], low[x])
            if not up or low[x] > disc[up]:
                count += 1
                while True:
                    z = stack.pop()
                    comp[z] = count
                    if z == x:
                        break
                links.append((x, up))
    tree = [[] for _ in range(count + 1)]
    for x, up in links:
        if up:
            tree[comp[x]].append(comp[up])
            tree[comp[up]].append(comp[x])
    par, dep = [0] * (count + 1), [0] * (count + 1)
    order = [comp[1]]
    for x in order:
        for y in tree[x]:
            if y != par[x]:
                par[y], dep[y] = x, dep[x] + 1
                order.append(y)
    jump = [par]
    for _ in range(16):
        last = jump[-1]
        jump.append([last[p] for p in last])

    def dist(x, y):
        s = dep[x] + dep[y]
        if dep[x] < dep[y]:
            x, y = y, x
        gap = dep[x] - dep[y]
        for k in range(16):
            if gap >> k & 1:
                x = jump[k][x]
        if x != y:
            for k in range(15, -1, -1):
                if jump[k][x] != jump[k][y]:
                    x, y = jump[k][x], jump[k][y]
            x = par[x]
        return s - 2 * dep[x]

    for _ in range(q):
        a, b, c = comp[next(data)], comp[next(data)], comp[next(data)]
        ab, ac, bc = dist(a, b), dist(a, c), dist(b, c)
        print("".join("1" if s == 0 else "0" for s in (ab + ac - bc, ab + bc - ac, ac + bc - ab)))


main()

import sys


def weak_tunnels(n, tunnels, events):
    # tunnels: pairs (a, b). events: (1, a, b), (2, i) or (3, a, b). Return the answers in order.
    q = len(events)
    life = [[a, b, 0, q] for a, b in tunnels]
    asks = []
    for t, e in enumerate(events):
        if e[0] == 1:
            life.append([e[1], e[2], t, q])
        elif e[0] == 2:
            life[e[1] - 1][3] = t
        else:
            asks.append((t, e[1], e[2]))
    answers = []
    # a stretch [l, r) of events, a forest of lasting tunnels (u, v, length) on `size` places,
    # the tunnels (u, v, from, to) that change inside, and the questions inside
    todo = [(0, q, n + 1, [], life, asks)]
    while todo:
        l, r, size, lasting, moving, asks = todo.pop()
        rest = []
        for u, v, s, e in moving:
            if s <= l and e >= r:
                lasting.append((u, v, 1))
            else:
                rest.append((u, v, s, e))
        # 1. a spanning forest of the lasting tunnels
        near = [[] for _ in range(size)]
        for i, (u, v, _) in enumerate(lasting):
            near[u].append((v, i))
            near[v].append((u, i))
        up, up_length, depth = [-1] * size, [0] * size, [-1] * size
        in_forest = bytearray(len(lasting))
        order = []
        for root in range(size):
            if depth[root] >= 0:
                continue
            depth[root] = 0
            head = len(order)
            order.append(root)
            while head < len(order):
                u = order[head]
                head += 1
                for v, i in near[u]:
                    if depth[v] < 0:
                        depth[v] = depth[u] + 1
                        up[v] = u
                        up_length[v] = lasting[i][2]
                        in_forest[i] = 1
                        order.append(v)
        # 2. every other tunnel closes a ring: glue the ring into its highest place
        group = list(range(size))

        def find(x):
            while group[x] != x:
                group[x] = group[group[x]]
                x = group[x]
            return x

        for i, (u, v, _) in enumerate(lasting):
            if not in_forest[i]:
                u, v = find(u), find(v)
                while u != v:
                    if depth[u] < depth[v]:
                        u, v = v, u
                    group[u] = u = find(up[u])
        # 3. keep the named places and the forks between them, and turn chains into one long tunnel
        keep = bytearray(size)
        for u, v, _, _ in rest:
            keep[find(u)] = keep[find(v)] = 1
        for _, a, b in asks:
            keep[find(a)] = keep[find(b)] = 1
        hang, hang_length = [-1] * size, [0] * size
        thin = []
        for x in reversed(order):
            if group[x] != x or up[x] < 0:
                continue
            if keep[x]:
                y, length = x, up_length[x]
            elif hang[x] >= 0:
                y, length = hang[x], hang_length[x] + up_length[x]
            else:
                continue
            p = find(up[x])
            if not keep[p]:
                if hang[p] < 0:
                    hang[p], hang_length[p] = y, length
                    continue
                keep[p] = 1
                thin.append((p, hang[p], hang_length[p]))
            thin.append((p, y, length))
        if r - l == 1:
            a, b = find(asks[0][1]), find(asks[0][2])
            route = [length for _, _, length in thin]
            answers.append(0 if a == b else sum(route) if route else -1)  # viz: ask
            continue
        name = [0] * size
        many = 0
        for x in range(size):
            if keep[x]:
                name[x] = many
                many += 1
        thin = [(name[u], name[v], length) for u, v, length in thin]
        rest = [(name[find(u)], name[find(v)], s, e) for u, v, s, e in rest]
        asks = [(t, name[find(a)], name[find(b)]) for t, a, b in asks]
        mid = (l + r) // 2
        early = [x for x in asks if x[0] < mid]
        late = [x for x in asks if x[0] >= mid]
        if late:
            todo.append((mid, r, many, thin[:], [x for x in rest if x[3] > mid], late))
        if early:
            todo.append((l, mid, many, thin, [x for x in rest if x[2] < mid], early))
    return answers


def main():
    lines = sys.stdin.buffer.read().split(b"\n")
    n, m, q = map(int, lines[0].split())
    tunnels = [tuple(map(int, x.split())) for x in lines[1:m + 1]]
    events = [tuple(map(int, x.split())) for x in lines[m + 1:m + q + 1]]
    print(*weak_tunnels(n, tunnels, events), sep="\n")


main()

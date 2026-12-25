import sys


def good_spots(h, w, floor):
    # floor: h strings of '.' and '#'. Return the number of pairs, or -1.
    dark_id, light_id = {}, {}
    for r in range(h):
        for c in range(w):
            if floor[r][c] == ".":
                side = dark_id if (r + c) % 2 == 0 else light_id
                side[r, c] = len(side)
    n = len(dark_id)
    if len(light_id) != n:
        return -1
    near = [[light_id[s] for s in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)) if s in light_id] for r, c in dark_id]
    mate, owner = [-1] * n, [-1] * n
    matched = 0
    while True:
        layer = [0 if mate[u] < 0 else -1 for u in range(n)]
        queue = [u for u in range(n) if mate[u] < 0]
        for u in queue:
            for v in near[u]:
                z = owner[v]
                if z >= 0 and layer[z] < 0:
                    layer[z] = layer[u] + 1
                    queue.append(z)
        ptr = [0] * n
        gained = 0
        for root in range(n):
            if mate[root] >= 0:
                continue
            path = [root]
            while path:
                u = path[-1]
                if ptr[u] == len(near[u]):
                    layer[u] = -1
                    path.pop()
                    continue
                v = near[u][ptr[u]]
                ptr[u] += 1
                z = owner[v]
                if z < 0:
                    while path:
                        x = path.pop()
                        following = mate[x]
                        mate[x], owner[v] = v, x
                        v = following
                    gained += 1
                elif layer[z] == layer[u] + 1:
                    path.append(z)
        if not gained:
            break
        matched += gained
    if matched < n:
        return -1
    after = [[owner[v] for v in near[u] if owner[v] != u] for u in range(n)]  # viz: link
    order, low, comp = [0] * n, [0] * n, [-1] * n
    reach, stack = [], []
    clock = total = 0
    ptr = [0] * n
    for root in range(n):
        if order[root]:
            continue
        work = [root]
        while work:
            u = work[-1]
            if not order[u]:
                clock += 1
                order[u] = low[u] = clock  # viz: visit
                stack.append(u)
            if ptr[u] < len(after[u]):
                v = after[u][ptr[u]]
                ptr[u] += 1
                if not order[v]:
                    work.append(v)
                elif comp[v] < 0 and order[v] < low[u]:
                    low[u] = order[v]
                continue
            work.pop()
            if work and low[u] < low[work[-1]]:
                low[work[-1]] = low[u]
            if low[u] == order[u]:
                name = len(reach)
                members = []
                bits = 0
                while True:
                    x = stack.pop()
                    comp[x] = name
                    members.append(x)
                    bits |= 1 << x
                    if x == u:
                        break
                for x in members:
                    for v in after[x]:
                        if comp[v] != name:
                            bits |= reach[comp[v]]
                reach.append(bits)
                direct = set(members)
                for x in members:
                    direct.update(after[x])
                total += len(members) * len(direct)
    return total


def main():
    data = sys.stdin.read().split()
    h, w = int(data[0]), int(data[1])
    print(good_spots(h, w, data[2:2 + h]))


main()

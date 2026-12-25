import sys


def split_rooms(n, u, v, lists):
    # lists holds, for each evening, k and then k rooms. Return one count per evening.
    adj = [[] for _ in range(n + 1)]
    for i, (a, b) in enumerate(zip(u, v)):
        adj[a].append((b, i))
        adj[b].append((a, i))
    tin = [0] * (n + 1)
    low = [0] * (n + 1)
    par = [1] * (n + 1)
    pe = [-1] * (n + 1)
    order = [1]
    tin[1] = low[1] = 1
    stack = [(1, iter(adj[1]))]
    while stack:
        x, rest = stack[-1]
        for y, i in rest:
            if not tin[y]:
                par[y] = x
                pe[y] = i
                order.append(y)
                tin[y] = low[y] = len(order)
                stack.append((y, iter(adj[y])))
                break
            if i != pe[x] and tin[y] < low[x]:
                low[x] = tin[y]
        else:
            stack.pop()
            if stack and low[x] < low[par[x]]:
                low[par[x]] = low[x]
    nodes = 2 * n + 1
    blk = [0] * (n + 1)
    up = [1] * nodes
    kids = [0] * (n + 1)
    bfs = [1]
    for x in order[1:]:
        p = par[x]
        blk[x] = x if low[x] >= tin[p] else blk[p]
        if blk[x] == x:
            kids[p] += 1
            up[n + x] = p
            bfs.append(n + x)
        up[x] = n + blk[x]
        bfs.append(x)
    weight = [0] * nodes
    for x in range(1, n + 1):
        weight[x] = 1 if kids[x] >= (2 if x == 1 else 1) else 0
    pre = [0] * nodes
    dep = [0] * nodes
    pre[1] = weight[1]
    for x in bfs[1:]:
        p = up[x]
        dep[x] = dep[p] + 1
        pre[x] = pre[p] + weight[x]
    size = [1] * nodes
    heavy = [0] * nodes
    for x in reversed(bfs[1:]):
        p = up[x]
        size[p] += size[x]
        if not heavy[p] or size[x] > size[heavy[p]]:
            heavy[p] = x
    head_of = [1] * nodes
    pos = [0] * nodes
    free = [1] * nodes
    for x in bfs[1:]:
        p = up[x]
        head_of[x] = head_of[p] if heavy[p] == x else x
        pos[x] = free[p]
        free[p] += size[x]
        free[x] = pos[x] + 1


    def meeting(x, y):
        while head_of[x] != head_of[y]:
            if dep[head_of[x]] < dep[head_of[y]]:
                y = up[head_of[y]]
            else:
                x = up[head_of[x]]
        return x if dep[x] < dep[y] else y


    answers = []
    start = 0
    while start < len(lists):
        k = lists[start]
        rooms = sorted(lists[start + 1:start + 1 + k], key=pos.__getitem__)
        start += 1 + k
        total = 0
        highest = rooms[0]
        for x, y in zip(rooms, rooms[1:] + rooms[:1]):
            meet = meeting(x, y)
            total += pre[x] + pre[y] - 2 * pre[meet]
            if dep[meet] < dep[highest]:
                highest = meet
        listed = sum(weight[x] for x in rooms)
        answers.append(total // 2 + weight[highest] - listed)  # viz: ask
    return answers


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, m = d[0], d[1]
    rest = d[3:3 + 2 * m]
    print(*split_rooms(n, rest[0::2], rest[1::2], d[3 + 2 * m:]), sep="\n")


main()

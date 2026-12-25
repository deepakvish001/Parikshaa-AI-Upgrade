import sys


def middle_rooms(n, edges, queries):
    # Return one string of three characters ('0' or '1') for every (a, b, c).
    near = [[] for _ in range(n + 1)]
    for u, v in edges:
        near[u].append(v)
        near[v].append(u)
    disc = [0] * (n + 1)
    low = [0] * (n + 1)
    disc[1] = low[1] = timer = 1
    stack = []
    blocks = []
    work = [(1, 0, iter(near[1]))]
    while work:
        room, up, rest = work[-1]
        for to in rest:
            if not disc[to]:
                timer += 1
                disc[to] = low[to] = timer
                stack.append(to)
                work.append((to, room, iter(near[to])))
                break
            if to != up:
                low[room] = min(low[room], disc[to])
        else:
            work.pop()
            if up:
                low[up] = min(low[up], low[room])
                if low[room] >= disc[up]:
                    members = []
                    while not members or members[-1] != room:
                        members.append(stack.pop())
                    blocks.append((up, members))
    total = n + len(blocks) + 1
    parent = [1] * total
    depth = [0] * total
    for k in range(len(blocks) - 1, -1, -1):
        head, members = blocks[k]
        node = n + 1 + k
        parent[node] = head
        depth[node] = depth[head] + 1
        for x in members:
            parent[x] = node
            depth[x] = depth[node] + 1
    jump = [parent]
    for _ in range(16):
        last = jump[-1]
        jump.append([last[p] for p in last])

    def dist(x, y):
        total_depth = depth[x] + depth[y]
        if depth[x] < depth[y]:
            x, y = y, x
        gap = depth[x] - depth[y]
        for k in range(16):
            if gap >> k & 1:
                x = jump[k][x]
        if x != y:
            for k in range(15, -1, -1):
                if jump[k][x] != jump[k][y]:
                    x = jump[k][x]
                    y = jump[k][y]
            x = parent[x]
        return total_depth - 2 * depth[x]

    answers = []
    for a, b, c in queries:
        ab, ac, bc = dist(a, b), dist(a, c), dist(b, c)
        text = ""
        for spare, p, q in ((ab + ac - bc, ab, ac), (ab + bc - ac, ab, bc), (ac + bc - ab, ac, bc)):
            text += "1" if spare <= 0 or (spare <= 2 and min(p, q) <= 2) else "0"
        answers.append(text)
    return answers


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, m, q = next(data), next(data), next(data)
    edges = [(next(data), next(data)) for _ in range(m)]
    queries = [(next(data), next(data), next(data)) for _ in range(q)]
    print("\n".join(middle_rooms(n, edges, queries)))


main()

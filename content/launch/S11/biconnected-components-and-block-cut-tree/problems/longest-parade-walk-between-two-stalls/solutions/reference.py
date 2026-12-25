import sys


def longest_walks(n, lanes, queries):
    # lanes are (a, b, w). Return the longest repeat-free length for every (u, v).
    near = [[] for _ in range(n + 1)]
    for i, (a, b, w) in enumerate(lanes):
        near[a].append((b, w, i))
        near[b].append((a, w, i))
    disc = [0] * (n + 1)
    low = [0] * (n + 1)
    deep = [0] * (n + 1)
    loop = [0] * (n + 1)
    head = [1] * (n + 1)
    block = [0] * (n + 1)
    pos = [0] * (n + 1)
    lengths = [0]
    disc[1] = low[1] = timer = 1
    stack = []
    done = []
    work = [(1, -1, iter(near[1]))]
    while work:
        x, door, rest = work[-1]
        for to, w, i in rest:
            if not disc[to]:
                timer += 1
                disc[to] = low[to] = timer
                deep[to] = deep[x] + w
                head[to] = x
                stack.append(to)
                work.append((to, i, iter(near[to])))
                break
            if i != door and disc[to] < disc[x]:
                low[x] = min(low[x], disc[to])
                loop[x] = deep[x] - deep[to] + w
        else:
            work.pop()
            if x == 1:
                continue
            p = head[x]
            low[p] = min(low[p], low[x])
            if low[x] >= disc[p]:
                members = []
                while not members or members[-1] != x:
                    members.append(stack.pop())
                length = max(loop[y] for y in members)
                for y in members:
                    head[y] = p
                    block[y] = len(lengths)
                    pos[y] = deep[y] - deep[p]
                    done.append(y)
                lengths.append(length)
    depth = [0] * (n + 1)
    far = [0] * (n + 1)
    for y in reversed(done):
        depth[y] = depth[head[y]] + 1
        length = lengths[block[y]]
        far[y] = far[head[y]] + max(pos[y], length - pos[y])
    jump = [head]
    for _ in range(14):
        last = jump[-1]
        jump.append([last[p] for p in last])
    answers = []
    for u, v in queries:
        if depth[u] < depth[v]:
            u, v = v, u
        x, y = u, v
        gap = depth[x] - depth[y]
        for k in range(15):
            if gap >> k & 1:
                x = jump[k][x]
        if x == y:
            answers.append(far[u] - far[v])  # viz: ask
            continue
        for k in range(14, -1, -1):
            if jump[k][x] != jump[k][y]:
                x = jump[k][x]
                y = jump[k][y]
        if block[x] == block[y]:
            length = lengths[block[x]]
            gap = abs(pos[x] - pos[y])
            answers.append(far[u] - far[x] + far[v] - far[y] + max(gap, length - gap))
        else:
            answers.append(far[u] + far[v] - 2 * far[head[x]])
    return answers


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, m, q = next(data), next(data), next(data)
    lanes = [(next(data), next(data), next(data)) for _ in range(m)]
    queries = [(next(data), next(data)) for _ in range(q)]
    print("\n".join(map(str, longest_walks(n, lanes, queries))))


main()

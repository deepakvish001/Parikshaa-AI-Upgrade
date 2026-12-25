import sys


def dark_rooms(n, generators, lines):
    near = [[] for _ in range(n + 1)]
    for g in generators:
        near[0].append(g)
        near[g].append(0)
    for a, b in lines:
        near[a].append(b)
        near[b].append(a)
    entry = [0] * (n + 1)
    low = [0] * (n + 1)
    size = [1] * (n + 1)
    lost = [0] * (n + 1)
    used = [0] * (n + 1)
    entry[0] = low[0] = 1
    clock = 1
    stack = [0]
    while stack:
        u = stack[-1]
        if used[u] < len(near[u]):
            v = near[u][used[u]]
            used[u] += 1
            if not entry[v]:
                clock += 1
                entry[v] = low[v] = clock
                stack.append(v)
            elif entry[v] < low[u]:
                low[u] = entry[v]
        else:
            stack.pop()
            if stack:
                p = stack[-1]
                if low[u] < low[p]:
                    low[p] = low[u]
                size[p] += size[u]
                if low[u] >= entry[p]:
                    lost[p] += size[u]  # viz: child
    return lost[1:]


def main():
    data = sys.stdin.read().split()
    n, m, k = int(data[0]), int(data[1]), int(data[2])
    generators = [int(x) for x in data[3:3 + k]]
    at = 3 + k
    lines = [(int(data[at + 2 * i]), int(data[at + 2 * i + 1])) for i in range(m)]
    print(*dark_rooms(n, generators, lines))


main()

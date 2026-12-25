import sys


def best_road(n, roads):
    # roads is a list of (u, v). Return (smallest_risk, number_of_pairs).
    near = [[] for _ in range(n + 1)]
    for i, (u, v) in enumerate(roads):
        near[u].append((v, i))
        near[v].append((u, i))
    tin = [0] * (n + 1)
    low = [0] * (n + 1)
    size = [1] * (n + 1)
    parent = [0] * (n + 1)
    used = [-1] * (n + 1)
    order = [1]
    tin[1] = low[1] = 1
    stack = [(1, iter(near[1]))]
    while stack:
        a, rest = stack[-1]
        for b, i in rest:
            if i == used[a]:
                continue
            if tin[b]:
                if tin[b] < low[a]:
                    low[a] = tin[b]
            else:
                order.append(b)
                tin[b] = low[b] = len(order)
                parent[b] = a
                used[b] = i
                stack.append((b, iter(near[b])))
                break
        else:
            stack.pop()
            p = parent[a]
            if p:
                size[p] += size[a]
                if low[a] < low[p]:
                    low[p] = low[a]
    down = [0] * (n + 1)
    ends = [1] * (n + 1)
    total = 0
    best, ways = -1, 0
    for i in range(n - 1, 0, -1):
        a = order[i]
        p = parent[a]
        weight = size[a] * (n - size[a]) if low[a] > tin[p] else 0
        total += weight
        length = down[a] + (1 if weight else 0)
        through = down[p] + length
        if through > best:
            best, ways = through, ends[p] * ends[a]
        elif through == best:
            ways += ends[p] * ends[a]
        if length > down[p]:
            down[p], ends[p] = length, ends[a]  # viz: merge
        elif length == down[p]:
            ends[p] += ends[a]  # viz: tie
    near2 = [[] for _ in range(n + 1)]
    for a in order[1:]:
        w = size[a] * (n - size[a]) if low[a] > tin[parent[a]] else 0
        near2[a].append((parent[a], w))
        near2[parent[a]].append((a, w))

    def walk(s):
        dist = {s: (0, 0)}
        todo = [s]
        for a in todo:
            for b, w in near2[a]:
                if b not in dist:
                    dist[b] = (dist[a][0] + (1 if w else 0), dist[a][1] + w)
                    todo.append(b)
        return dist

    first = walk(1)
    x = max(first, key=lambda v: first[v][0])
    second = walk(x)
    gain = max(second.values())[1]
    return total - gain, ways


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    roads = [(data[2 + 2 * i], data[3 + 2 * i]) for i in range(m)]
    print(*best_road(n, roads))


main()

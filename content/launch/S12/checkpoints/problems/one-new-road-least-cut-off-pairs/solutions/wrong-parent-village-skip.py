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
            if b == parent[a]:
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
        length = down[a] + weight
        through = down[p] + length
        if through > best:
            best, ways = through, ends[p] * ends[a]
        elif through == best:
            ways += ends[p] * ends[a]
        if length > down[p]:
            down[p], ends[p] = length, ends[a]  # viz: merge
        elif length == down[p]:
            ends[p] += ends[a]  # viz: tie
    return total - best, ways


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    roads = [(data[2 + 2 * i], data[3 + 2 * i]) for i in range(m)]
    print(*best_road(n, roads))


main()

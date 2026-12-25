import sys


def cheapest_power(n, belts):
    # belts holds (u, v, w). Return (P, count), or (-1, 0) when there is no answer.
    out = [[] for _ in range(n + 1)]
    back = [[] for _ in range(n + 1)]
    for u, v, w in belts:
        out[u].append((v, 0))
        back[v].append((u, 0))
        out[v].append((u, w))
        back[u].append((v, w))

    def spread(graph, start, seen, power):
        seen[start] = True
        stack = [start]
        reached = 1
        while stack:
            for y, cost in graph[stack.pop()]:
                if cost <= power and not seen[y]:
                    seen[y] = True
                    stack.append(y)
                    reached += 1
        return reached

    def good(power):
        seen = [False] * (n + 1)
        root = 1
        for s in range(1, n + 1):
            if not seen[s]:
                root = s
                spread(out, s, seen, power)
        if spread(out, root, [False] * (n + 1), power) < n:
            return 0
        return spread(back, root, [False] * (n + 1), power)

    levels = sorted({0} | {w for u, v, w in belts})
    if not good(levels[-1]):
        return levels[-1], 1
    low, high = -1, len(levels) - 1
    while high - low > 1:
        mid = (low + high) // 2
        if good(levels[mid]):  # viz: probe
            high = mid
        else:
            low = mid
    return levels[high], good(levels[high])


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    belts = [tuple(data[2 + 3 * j:5 + 3 * j]) for j in range(m)]
    power, count = cheapest_power(n, belts)
    if power < 0:
        print(-1)
    else:
        print(power, count)


main()

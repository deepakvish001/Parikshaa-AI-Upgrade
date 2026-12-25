import sys


def part_days(n, d, doors, pairs):
    # doors[i] joins doors[i][0] and doors[i][1]; door i+1 is bricked on day i+1 if i+1 <= d.
    parent = list(range(n + 1))
    size = [1] * (n + 1)
    stamp = [d + 1] * (n + 1)
    for i in range(len(doors), 0, -1):
        u, v = doors[i - 1]
        while parent[u] != u:
            u = parent[u]
        while parent[v] != v:
            v = parent[v]
        if u == v:
            continue
        if size[u] < size[v]:
            u, v = v, u
        parent[v] = u
        size[u] += size[v]
        stamp[v] = min(i, d + 1)  # viz: join
    answer = []
    for x, y in pairs:
        best = d + 1
        while x != y:
            if size[x] > size[y]:
                x, y = y, x
            if parent[x] == x:
                best = 0
                break
            best = min(best, stamp[x])
            x = parent[x]
        answer.append(-1 if best == d + 1 else best)  # viz: pair
    return answer


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, d, k = data[:4]
    doors = [(data[4 + 2 * i], data[5 + 2 * i]) for i in range(m)]
    base = 4 + 2 * m
    pairs = [(data[base + 2 * i], data[base + 2 * i + 1]) for i in range(k)]
    print(*part_days(n, d, doors, pairs))


main()

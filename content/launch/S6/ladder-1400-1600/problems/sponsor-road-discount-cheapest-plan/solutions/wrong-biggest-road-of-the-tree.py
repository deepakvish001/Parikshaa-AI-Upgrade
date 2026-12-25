import sys


def best_plan(n, roads):
    parent = list(range(n + 1))
    above = [0] * (n + 1)
    size = [1] * (n + 1)
    total = 0
    joined = 0
    for u, v, w, s in sorted(roads, key=lambda road: road[2]):
        a, b = u, v
        while parent[a] != a:
            a = parent[a]
        while parent[b] != b:
            b = parent[b]
        if a == b:
            continue
        if size[a] > size[b]:
            a, b = b, a
        parent[a] = b
        above[a] = w
        size[b] += size[a]
        total += w
        joined += 1
    if joined != n - 1:
        return -1, 0
    best, pick = total, 0
    for j, (u, v, w, s) in enumerate(roads, 1):
        high = 0
        while u != v:
            if parent[u] == u or (parent[v] != v and above[v] < above[u]):
                high = max(high, above[v])
                v = parent[v]
            else:
                high = max(high, above[u])
                u = parent[u]
        value = total + w - (max(above) if roads[j - 1][0] != roads[j - 1][1] else 0) - s
        if value < best:
            best, pick = value, j
    return best, pick


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    print(*best_plan(n, [data[2 + 4 * i:6 + 4 * i] for i in range(m)]))


main()

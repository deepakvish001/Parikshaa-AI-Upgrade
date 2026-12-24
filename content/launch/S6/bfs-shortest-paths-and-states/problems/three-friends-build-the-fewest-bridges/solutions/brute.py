import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, x, y, z = data[:5]
    adj = [[] for _ in range(n + 1)]
    for i in range(m):
        a, b, w = data[5 + 3 * i:8 + 3 * i]
        adj[a].append((b, w))
        adj[b].append((a, w))
    best = -1
    for meet in range(1, n + 1):
        cost = {meet: 0}
        level = 0
        todo = [meet]
        while todo:
            later = []
            for u in todo:
                if cost[u] != level:
                    continue
                for v, w in adj[u]:
                    if level + w < cost.get(v, 10**9):
                        cost[v] = level + w
                        (todo if w == 0 else later).append(v)
            todo = later
            level += 1
        if x in cost and y in cost and z in cost:
            total = cost[x] + cost[y] + cost[z]
            if best < 0 or total < best:
                best = total
    print(best)


main()

import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    road = [0, 0] + data[1:n]
    g = [0] + data[n:]
    depth = [0] * (n + 1)
    for i in range(2, n + 1):
        depth[i] = depth[road[i]] + 1
    own = {}
    for i in range(1, n + 1):
        own.setdefault(g[i], []).append(i)
    forts = [0] * (n + 1)
    roads = [0] * (n + 1)
    for members in own.values():
        area = {members[0]}
        top = members[0]
        for u in members[1:]:
            while u not in area:
                if depth[u] > depth[top]:
                    area.add(u)
                    roads[u] += 1
                    u = road[u]
                else:
                    roads[top] += 1
                    top = road[top]
                    area.add(top)
        for v in area:
            forts[v] += 1
    print(sum(a * (a - 1) * (a - 2) - b * (b - 1) * (b - 2) for a, b in zip(forts, roads)) // 6)


main()

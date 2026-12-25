import sys


def worst(adj, n):
    most = 0
    for start in range(1, n + 1):
        dist = {start: 0}
        order = [start]
        for x in order:
            for y in adj[x]:
                if y not in dist:
                    dist[y] = dist[x] + 1
                    order.append(y)
        most = max(most, max(dist.values()))
    return most


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    roads = list(zip(data[1::2], data[2::2]))
    answer = []
    for closed in range(len(roads)):
        adj = [[] for _ in range(n + 1)]
        for i, (a, b) in enumerate(roads):
            if i != closed:
                adj[a].append(b)
                adj[b].append(a)
        side = [roads[closed][0]]
        for x in side:
            for y in adj[x]:
                if y not in side:
                    side.append(y)
        other = [x for x in range(1, n + 1) if x not in side]
        best = n
        for a in side:
            for b in other:
                adj[a].append(b)
                adj[b].append(a)
                best = min(best, worst(adj, n))
                adj[a].pop()
                adj[b].pop()
        answer.append(best)
    print(*answer)


main()

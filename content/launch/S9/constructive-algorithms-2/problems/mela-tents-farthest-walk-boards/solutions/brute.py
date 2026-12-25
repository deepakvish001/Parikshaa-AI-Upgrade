import sys
from itertools import product


def farthest(adj, s):
    dist = {s: 0}
    queue = [s]
    for u in queue:
        for v in adj[u]:
            if v not in dist:
                dist[v] = dist[u] + 1
                queue.append(v)
    return max(dist.values())


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    e = [int(x) for x in data[1:]]
    if n == 1:
        print("YES" if e == [0] else "NO")
        return
    for code in product(range(n), repeat=n - 2):
        degree = [1] * n
        for x in code:
            degree[x] += 1
        edges = []
        for x in code:
            leaf = min(i for i in range(n) if degree[i] == 1)
            edges.append((leaf, x))
            degree[leaf] -= 1
            degree[x] -= 1
        edges.append(tuple(i for i in range(n) if degree[i] == 1))
        adj = [[] for _ in range(n)]
        for a, b in edges:
            adj[a].append(b)
            adj[b].append(a)
        if all(farthest(adj, i) == e[i] for i in range(n)):
            print("YES")
            for a, b in edges:
                print(a + 1, b + 1)
            return
    print("NO")


main()

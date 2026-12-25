import sys
from itertools import combinations


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, q = next(data), next(data)
    adj = [[] for _ in range(n + 1)]
    for _ in range(n - 1):
        a, b, w = next(data), next(data), next(data)
        adj[a].append((b, w))
        adj[b].append((a, w))
    for _ in range(q):
        k, gap = next(data), next(data)
        pumps = [next(data) for _ in range(k)]
        far = {}
        for s in pumps:
            seen = {s: 0}
            todo = [s]
            for v in todo:
                for u, w in adj[v]:
                    if u not in seen:
                        seen[u] = seen[v] + w
                        todo.append(u)
            far[s] = seen
        for size in range(k, 0, -1):
            if any(all(far[a][b] >= gap for a, b in combinations(c, 2)) for c in combinations(pumps, size)):
                print(size)
                break


main()

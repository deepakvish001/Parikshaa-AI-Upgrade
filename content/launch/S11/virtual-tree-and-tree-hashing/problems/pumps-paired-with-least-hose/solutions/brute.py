import sys
from functools import lru_cache


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, q = next(data), next(data)
    adj = [[] for _ in range(n + 1)]
    for _ in range(n - 1):
        a, b, w = next(data), next(data), next(data)
        adj[a].append((b, w))
        adj[b].append((a, w))
    for _ in range(q):
        pumps = [next(data) for _ in range(next(data))]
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

        @lru_cache(maxsize=None)
        def best(left):
            if not left:
                return 0
            first, rest = left[0], left[1:]
            return min(far[first][rest[i]] + best(rest[:i] + rest[i + 1 :]) for i in range(len(rest)))

        print(best(tuple(pumps)))


main()

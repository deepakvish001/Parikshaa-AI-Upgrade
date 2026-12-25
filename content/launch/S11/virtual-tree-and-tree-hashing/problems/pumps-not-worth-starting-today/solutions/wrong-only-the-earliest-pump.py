import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, q = next(data), next(data)
    adj = [[] for _ in range(n + 1)]
    for _ in range(n - 1):
        a, b, w = next(data), next(data), next(data)
        adj[a].append((b, w))
        adj[b].append((a, w))
    for _ in range(q):
        pumps = [(next(data), next(data)) for _ in range(next(data))]
        covered = set()
        for s, start in [min(pumps, key=lambda x: x[1])]:
            seen = {s: start}
            todo = [s]
            for v in todo:
                for u, w in adj[v]:
                    if u not in seen:
                        seen[u] = seen[v] + w
                        todo.append(u)
            for v, t in pumps:
                if v != s and seen[v] <= t:
                    covered.add(v)
        print(len(covered))


main()

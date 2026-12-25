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
        farms = [next(data) for _ in range(next(data))]
        total = 0
        for i, s in enumerate(farms):
            seen = {s: 10**9}
            todo = [s]
            for v in todo:
                for u, w in adj[v]:
                    if u not in seen:
                        seen[u] = min(seen[v], w)
                        todo.append(u)
            total += sum(seen[t] for t in farms[i + 1 :])
        print(total)


main()

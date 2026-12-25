import sys


def main():
    d = iter(map(int, sys.stdin.read().split()))
    n, m, q = next(d), next(d), next(d)
    adj = [[] for _ in range(n + 1)]
    for _ in range(m):
        a, b = next(d), next(d)
        adj[a].append(b)
        adj[b].append(a)
    for _ in range(q):
        k = next(d)
        rooms = [next(d) for _ in range(k)]
        listed = set(rooms)
        critical = 0
        for locked in range(1, n + 1):
            if locked in listed:
                continue
            seen = {locked, rooms[0]}
            todo = [rooms[0]]
            while todo:
                x = todo.pop()
                for y in adj[x]:
                    if y not in seen:
                        seen.add(y)
                        todo.append(y)
            critical += not listed <= seen
        print(critical)


main()

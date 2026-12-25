import sys


def main():
    d = iter(map(int, sys.stdin.read().split()))
    n, m, k = next(d), next(d), next(d)
    people = [0] + [next(d) for _ in range(n)]
    doors = [next(d) for _ in range(k)]
    adj = [[] for _ in range(n + 1)]
    for _ in range(m):
        a, b = next(d), next(d)
        adj[a].append(b)
        adj[b].append(a)
    best = (1, -1)
    total = sum(people)
    for bad in range(1, n + 1):
        seen = bytearray(n + 1)
        seen[bad] = 1
        todo = []
        for x in doors:
            if not seen[x]:
                seen[x] = 1
                todo.append(x)
        safe = 0
        while todo:
            x = todo.pop()
            safe += people[x]
            for y in adj[x]:
                if not seen[y]:
                    seen[y] = 1
                    todo.append(y)
        trapped = total - people[bad] - safe
        if trapped > best[1]:
            best = (bad, trapped)
    print(*best)


main()

import sys


def main():
    d = iter(map(int, sys.stdin.read().split()))
    n, m, q = next(d), next(d), next(d)
    base = [(next(d), next(d)) for _ in range(m)]
    for _ in range(q):
        a, b, c, e = next(d), next(d), next(d), next(d)
        cables = base + [(a, b), (c, e)]
        adj = [[] for _ in range(n + 1)]
        for i, (x, y) in enumerate(cables):
            adj[x].append((y, i))
            adj[y].append((x, i))
        risky = 0
        for cut in range(m):
            seen = bytearray(n + 1)
            seen[1] = 1
            todo = [1]
            found = 1
            while todo:
                x = todo.pop()
                for y, i in adj[x]:
                    if i != cut and not seen[y]:
                        seen[y] = 1
                        found += 1
                        todo.append(y)
            risky += found < n
        print(risky)


main()

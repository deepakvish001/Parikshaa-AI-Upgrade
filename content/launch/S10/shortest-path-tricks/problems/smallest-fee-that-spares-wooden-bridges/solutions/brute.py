import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, limit = data[:3]
    adj = [[] for _ in range(n + 1)]
    total = 0
    for i in range(m):
        u, v, length, wood = data[3 + 4 * i:7 + 4 * i]
        adj[u].append((v, length, wood))
        adj[v].append((u, length, wood))
        total += length
    routes = set()

    def walk(u, seen, length, wood):
        if u == n:
            routes.add((length, wood))
            return
        for v, extra, w in adj[u]:
            if v not in seen:
                walk(v, seen | {v}, length + extra, wood + w)

    walk(1, {1}, 0, 0)
    marks = {0}
    for a, b in routes:
        for c, d in routes:
            if b > d and c >= a:
                tie = (c - a) // (b - d)
                marks.update((tie, tie + 1))
    for fee in sorted(marks):
        if not routes:
            break
        cheapest = min(a + fee * b for a, b in routes)
        if max(b for a, b in routes if a + fee * b == cheapest) <= limit:
            print(fee)
            return
    print(-1)


main()

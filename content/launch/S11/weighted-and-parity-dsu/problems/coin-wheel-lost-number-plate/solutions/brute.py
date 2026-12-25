import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    pos = 2
    adj = [[] for _ in range(n + 1)]
    notes = []

    def walk(start, seen):
        seen[start] = 0
        todo = [start]
        while todo:
            u = todo.pop()
            for v, w in adj[u]:
                if v not in seen:
                    seen[v] = seen[u] + w
                    todo.append(v)

    for _ in range(q):
        kind, a, b = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
        pos += 3
        if kind == 1:
            d = int(data[pos])
            pos += 1
            notes.append((a, b, d))
            adj[a].append((b, d))
            adj[b].append((a, -d))
        value = {}
        for u, v, d in notes:
            if u not in value:
                walk(u, value)
        g = 0
        for u, v, d in notes:
            g = math.gcd(g, value[u] + d - value[v])
        if kind == 1:
            print(g)
            continue
        mine = {}
        walk(a, mine)
        if b not in mine:
            print("?")
        else:
            print(mine[b] % g if g else mine[b])


import math
main()

import sys
from itertools import combinations_with_replacement


def linked(n, edges, skip, marked):
    adj = [[] for _ in range(n + 1)]
    for i, (a, b) in enumerate(edges):
        if i != skip:
            adj[a].append(b)
            adj[b].append(a)
    seen = {marked[0]}
    todo = [marked[0]]
    while todo:
        x = todo.pop()
        for y in adj[x]:
            if y not in seen:
                seen.add(y)
                todo.append(y)
    return all(x in seen for x in marked)


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, k = data[:3]
    marked = data[3:3 + k]
    rest = data[3 + k:]
    edges = [(rest[2 * i], rest[2 * i + 1]) for i in range(m)]
    pairs = [(a, b) for a in range(1, n + 1) for b in range(a + 1, n + 1)]
    extra = 0
    while True:
        for chosen in combinations_with_replacement(pairs, extra):
            full = edges + list(chosen)
            if all(linked(n, full, i, marked) for i in range(len(full))) and linked(n, full, -1, marked):
                print(extra)
                return
        extra += 1


main()

import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    near = [[] for _ in range(n + 1)]
    at = 2
    for _ in range(n - 1):
        u, v = data[at], data[at + 1]
        at += 2
        near[u].append(v)
        near[v].append(u)
    land = []
    for _ in range(m):
        k = data[at]
        cells = data[at + 1:at + 1 + k]
        at += 1 + k
        parent = {cells[0]: 0}
        todo = [cells[0]]
        for u in todo:
            for v in near[u]:
                if v not in parent:
                    parent[v] = u
                    todo.append(v)
        own = {cells[0]}
        for c in cells:
            while c not in own:
                own.add(c)
                c = parent[c]
        land.append(own)
    total = 0
    for j in range(m):
        for i in range(j):
            if land[i] & land[j]:
                total += 1
    print(total)


main()

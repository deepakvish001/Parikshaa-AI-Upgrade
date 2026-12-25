import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    a = data[2:2 + n]
    adj = [[] for _ in range(n)]
    for at in range(2 + n, len(data), 3):
        u, v, w = data[at] - 1, data[at + 1] - 1, data[at + 2]
        adj[u].append((v, w))
        adj[v].append((u, w))
    total = 0
    for x in range(n):
        for y in range(x + 1, n):
            limit = a[x] + a[y]
            seen = {x}
            todo = [x]
            while todo and y not in seen:
                p = todo.pop()
                for q, w in adj[p]:
                    if w <= limit and q not in seen:
                        seen.add(q)
                        todo.append(q)
            total += y in seen
    print(total)


main()

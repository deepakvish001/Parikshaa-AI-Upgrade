import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, q = data[:3]
    stock = [0] + data[3:3 + n]
    at = 3 + n
    adj = [[] for _ in range(n + 1)]
    for _ in range(m):
        u, v, w = data[at:at + 3]
        at += 3
        adj[u].append((v, w))
        adj[v].append((u, w))
    for _ in range(q):
        t, x, y = data[at:at + 3]
        at += 3
        if t == 1:
            stock[x] += y
            continue
        seen = {x}
        todo = [x]
        while todo:
            a = todo.pop()
            for b, w in adj[a]:
                if w <= y and b not in seen:
                    seen.add(b)
                    todo.append(b)
        total = 0
        for a in seen:
            total += stock[a]
            stock[a] = 0
        print(total)


main()

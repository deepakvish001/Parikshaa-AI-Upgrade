import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    s = data[2:2 + n]
    c = data[2 + n:2 + 2 * n]
    adj = [[] for _ in range(n)]
    for at in range(2 + 2 * n, len(data), 3):
        u, v, w = data[at] - 1, data[at + 1] - 1, data[at + 2]
        adj[u].append((v, w))
        adj[v].append((u, w))
    depot = [False] * n
    total = 0
    for limit, start in sorted((s[j], j) for j in range(n)):
        seen = {start}
        todo = [start]
        while todo:
            a = todo.pop()
            for b, w in adj[a]:
                if w <= limit and b not in seen:
                    seen.add(b)
                    todo.append(b)
        if not any(depot[a] for a in seen):
            best = min(seen, key=c.__getitem__)
            depot[best] = True
            total += c[best]
    print(total)


main()

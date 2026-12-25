import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    s = data[2:2 + n]
    c = data[2 + n:2 + 2 * n]
    adj = [[] for _ in range(n)]
    at = 2 + 2 * n
    for _ in range(m):
        u, v, w = data[at] - 1, data[at + 1] - 1, data[at + 2]
        at += 3
        adj[u].append((v, w))
        adj[v].append((u, w))
    reach = []
    for start in range(n):
        seen = {start}
        todo = [start]
        while todo:
            a = todo.pop()
            for b, w in adj[a]:
                if w <= s[start] and b not in seen:
                    seen.add(b)
                    todo.append(b)
        mask = 0
        for a in seen:
            mask |= 1 << a
        reach.append(mask)
    best = sum(c)
    for chosen in range(1 << n):
        if all(chosen & r for r in reach):
            best = min(best, sum(c[j] for j in range(n) if chosen >> j & 1))
    print(best)


main()

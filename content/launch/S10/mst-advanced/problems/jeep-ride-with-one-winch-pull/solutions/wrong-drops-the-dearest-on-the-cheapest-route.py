import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, q = data[:3]
    e = 3 + 3 * m
    roads = sorted(zip(data[5:e:3], data[3:e:3], data[4:e:3]))
    comp = list(range(n + 1))
    adj = [[] for _ in range(n + 1)]

    def find(t):
        while comp[t] != t:
            comp[t] = comp[comp[t]]
            t = comp[t]
        return t

    for w, u, v in roads:
        if find(u) != find(v):
            comp[find(u)] = find(v)
            adj[u].append((v, w))
            adj[v].append((u, w))
    for at in range(e, len(data), 2):
        a, b = data[at], data[at + 1]
        seen = {a: (0, 0)}
        todo = [a]
        while todo and b not in seen:
            x = todo.pop()
            top, second = seen[x]
            for y, w in adj[x]:
                if y not in seen:
                    seen[y] = (w, top) if w >= top else (top, max(second, w))
                    todo.append(y)
        print(seen[b][1] if b in seen else -1)


main()

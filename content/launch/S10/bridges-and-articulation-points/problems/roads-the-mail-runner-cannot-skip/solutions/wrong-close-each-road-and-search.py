import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, s, t = data[:4]
    roads = [(data[4 + 2 * i], data[5 + 2 * i]) for i in range(m)]
    adj = [[] for _ in range(n + 1)]
    for i, (u, v) in enumerate(roads):
        adj[u].append((v, i))
        adj[v].append((u, i))

    def route(closed):
        come = {s: None}
        queue = [s]
        for v in queue:
            for u, i in adj[v]:
                if i != closed and u not in come:
                    come[u] = (v, i)
                    queue.append(u)
        if t not in come:
            return None
        path, v = [], t
        while v != s:
            v, i = come[v]
            path.append(i)
        return path[::-1]

    first = route(-1)
    if first is None:
        print(-1)
        return
    need = [i + 1 for i in first if route(i) is None]
    print(len(need))
    if need:
        print(*need)


main()

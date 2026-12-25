import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[:2]
    adj = [[] for _ in range(n + 1)]
    for i in range(m):
        a, b = data[2 + 2 * i], data[3 + 2 * i]
        adj[a].append(b)
        adj[b].append(a)

    def far(closed):
        d = {1: 0}
        todo = [1]
        for u in todo:
            for v in adj[u]:
                if v != closed and v not in d:
                    d[v] = d[u] + 1
                    todo.append(v)
        return d

    base = far(0)
    if n not in base:
        print(-1)
        return
    need = []
    for room in range(1, n + 1):
        if room == 1 or room == n or far(room).get(n) != base[n]:
            need.append(room)
    need.sort(key=lambda x: base[x])
    print(len(need))
    print(*need)


main()

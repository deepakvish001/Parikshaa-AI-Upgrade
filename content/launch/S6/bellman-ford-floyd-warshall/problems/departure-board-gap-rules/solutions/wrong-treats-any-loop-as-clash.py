import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    t = data[2:2 + n]
    last = data[2 + n:2 + 2 * n]
    out = [[] for _ in range(n)]
    waiting = [0] * n
    for i in range(m):
        kind, u, v, d = data[2 + 2 * n + 4 * i:6 + 2 * n + 4 * i]
        u, v = u - 1, v - 1
        if kind == 2:
            u, v, d = v, u, -d
        if u == v:
            if d > 0:
                print("NO")
                return
            continue
        out[u].append((v, d))
        waiting[v] += 1
    ready = [x for x in range(n) if not waiting[x]]
    for x in ready:
        for y, d in out[x]:
            t[y] = max(t[y], t[x] + d)
            waiting[y] -= 1
            if not waiting[y]:
                ready.append(y)
    if len(ready) < n or any(a > b for a, b in zip(t, last)):
        print("NO")
    else:
        print(*t)


main()

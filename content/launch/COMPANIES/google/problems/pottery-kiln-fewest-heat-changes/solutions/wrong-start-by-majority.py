import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    heat = [0] + [int(x) for x in data[2:2 + n]]
    after = [[] for _ in range(n + 1)]
    waiting = [0] * (n + 1)
    for k in range(m):
        a, b = int(data[2 + n + 2 * k]), int(data[3 + n + 2 * k])
        after[a].append(b)
        waiting[b] += 1
    ready = [[], [], []]
    for j in range(1, n + 1):
        if not waiting[j]:
            ready[heat[j]].append(j)
    now = 1 if len(ready[1]) >= len(ready[2]) else 2
    changes, left = 0, n
    while left:
        if not ready[now]:
            now = 3 - now
            if not ready[now]:
                print(-1)
                return
            changes += 1
        job = ready[now].pop()
        left -= 1
        for nxt in after[job]:
            waiting[nxt] -= 1
            if not waiting[nxt]:
                ready[heat[nxt]].append(nxt)
    print(changes)


main()

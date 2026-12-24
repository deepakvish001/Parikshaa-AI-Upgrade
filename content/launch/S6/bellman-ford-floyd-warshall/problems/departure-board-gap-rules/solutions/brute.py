import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    ready = data[2:2 + n]
    last = data[2 + n:2 + 2 * n]
    out = [[] for _ in range(n)]
    for i in range(m):
        kind, u, v, d = data[2 + 2 * n + 4 * i:6 + 2 * n + 4 * i]
        if kind == 1:
            out[u - 1].append((v - 1, d))
        else:
            out[v - 1].append((u - 1, -d))
    best = list(ready)
    circle = [False]

    def go(start, x, seen, total):
        best[x] = max(best[x], ready[start] + total)
        for y, gap in out[x]:
            if y == start and total + gap > 0:
                circle[0] = True
            elif y not in seen:
                go(start, y, seen | {y}, total + gap)

    for s in range(n):
        go(s, s, {s}, 0)
    if circle[0] or any(a > b for a, b in zip(best, last)):
        print("NO")
    else:
        print(*best)


main()

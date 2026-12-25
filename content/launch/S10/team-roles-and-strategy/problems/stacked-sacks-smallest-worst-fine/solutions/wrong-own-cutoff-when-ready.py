import sys
import heapq


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    d = data[2:2 + n]
    c = data[2 + n:2 + 2 * n]
    w = data[2 + 2 * n:2 + 3 * n]
    waits = [0] * n
    above = [[] for _ in range(n)]
    for k in range(m):
        u, v = data[2 + 3 * n + 2 * k] - 1, data[3 + 3 * n + 2 * k] - 1
        waits[v] += 1
        above[u].append(v)
    ready = [(c[i], i) for i in range(n) if waits[i] == 0]
    heapq.heapify(ready)
    clock = worst = 0
    while ready:
        _, i = heapq.heappop(ready)
        clock += d[i]
        worst = max(worst, w[i] * max(0, clock - c[i]))
        for v in above[i]:
            waits[v] -= 1
            if waits[v] == 0:
                heapq.heappush(ready, (c[v], v))
    print(worst)


main()

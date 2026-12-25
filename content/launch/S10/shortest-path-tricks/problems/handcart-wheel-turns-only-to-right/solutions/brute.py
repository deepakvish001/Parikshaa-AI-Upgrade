import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[:2]
    near = [[] for _ in range(n + 1)]
    for i in range(m):
        u, v, length, a, b = data[2 + 5 * i:7 + 5 * i]
        near[u].append((v, length, a, (b + 180000) % 360000))
        near[v].append((u, length, b, (a + 180000) % 360000))
    if n == 1:
        print(0)
        return
    heap = [(0, 1, -1)]
    seen = set()
    while heap:
        d, x, facing = heapq.heappop(heap)
        if x == n:
            print(d)
            return
        if (x, facing) in seen:
            continue
        seen.add((x, facing))
        for to, length, leave, after in near[x]:
            turn = 0 if facing < 0 else (leave - facing) % 360000
            heapq.heappush(heap, (d + turn + length, to, after))
    print(-1)


import heapq
main()

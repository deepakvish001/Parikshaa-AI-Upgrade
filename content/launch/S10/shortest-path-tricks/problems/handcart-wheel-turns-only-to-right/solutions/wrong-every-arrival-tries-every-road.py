import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[:2]
    near = [[] for _ in range(n + 1)]
    for i in range(m):
        u, v, length, a, b = data[2 + 5 * i:7 + 5 * i]
        near[u].append((v, length, a, 2 * i))
        near[v].append((u, length, b, 2 * i + 1))
    if n == 1:
        print(0)
        return
    facing_after = []
    where = []
    for i in range(m):
        u, v, length, a, b = data[2 + 5 * i:7 + 5 * i]
        facing_after += [(b + 180000) % 360000, (a + 180000) % 360000]
        where += [v, u]
    best = [10 ** 18] * (2 * m)
    heap = []
    for to, length, leave, state in near[1]:
        best[state] = length
        heap.append((length, state))
    heapq.heapify(heap)
    while heap:
        d, came = heapq.heappop(heap)
        if d > best[came]:
            continue
        x, facing = where[came], facing_after[came]
        if x == n:
            print(d)
            return
        for to, length, leave, state in near[x]:
            total = d + (leave - facing) % 360000 + length
            if total < best[state]:
                best[state] = total
                heapq.heappush(heap, (total, state))
    print(-1)


import heapq
main()

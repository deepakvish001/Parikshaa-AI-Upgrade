import sys


def main():
    data = sys.stdin.read().split()
    n, m, limit = map(int, data[:3])
    near = [[] for _ in range(n + 1)]
    for i in range(m):
        a, b, c = map(int, data[3 + 3 * i:6 + 3 * i])
        near[a].append((b, c))
        near[b].append((a, c))
    done = [False] * (n + 1)
    heap = [(0, 1, ())]
    while heap:
        total, at, tolls = heapq.heappop(heap)
        if done[at]:
            continue
        done[at] = True
        if at == n:
            print(sum(sorted(tolls, reverse=True)[:limit]))
            return
        for to, toll in near[at]:
            if not done[to]:
                heapq.heappush(heap, (total + toll, to, tolls + (toll,)))
    print(-1)


import heapq
main()

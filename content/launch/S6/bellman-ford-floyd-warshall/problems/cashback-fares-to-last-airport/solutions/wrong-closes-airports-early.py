import heapq
import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    out = [[] for _ in range(n + 1)]
    for i in range(m):
        u, v, w = data[2 + 3 * i:5 + 3 * i]
        out[u].append((v, w))
    done = {}
    heap = [(0, 1)]
    while heap:
        d, x = heapq.heappop(heap)
        if x in done:
            continue
        done[x] = d
        for v, w in out[x]:
            if v not in done:
                heapq.heappush(heap, (d + w, v))
    print(done.get(n, "unreachable"))


main()

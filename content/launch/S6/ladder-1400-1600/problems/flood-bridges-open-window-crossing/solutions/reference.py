import sys


def earliest_arrival(n, bridges):
    near = [[] for _ in range(n + 1)]
    for u, v, w, a, b in bridges:
        if w <= a:
            near[u].append((v, w, a, b))
            near[v].append((u, w, a, b))
    best = [-1] * (n + 1)
    heap = [(0, 1)]
    while heap:
        t, u = heapq.heappop(heap)
        if best[u] >= 0:
            continue
        best[u] = t  # viz: settle
        for v, w, a, b in near[u]:
            if best[v] >= 0:
                continue
            r = t % (a + b)
            start = t if r + w <= a else t - r + a + b
            heapq.heappush(heap, (start + w, v))  # viz: offer
    return best[n]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    print(earliest_arrival(n, [data[2 + 5 * i:7 + 5 * i] for i in range(m)]))


import heapq

main()

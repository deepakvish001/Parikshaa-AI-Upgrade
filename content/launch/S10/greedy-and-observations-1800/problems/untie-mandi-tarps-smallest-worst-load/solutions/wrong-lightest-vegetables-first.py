import sys
import heapq


def worst_load(h, sheets):
    # Stalls are 1..n, h[i - 1] is stall i; each sheet is (u, v, w). Return the smallest worst load.
    n = len(h)
    near = []
    for i in range(n + 1):
        near.append([])
    load = [0] + h
    for u, v, w in sheets:
        near[u].append((v, w))
        near[v].append((u, w))
        load[u] += w
        load[v] += w
    heap = []
    for i in range(1, n + 1):
        heapq.heappush(heap, (h[i - 1], i))
    closed = [0] * (n + 1)
    worst = 0
    while heap:
        now, i = heapq.heappop(heap)
        if not closed[i]:
            closed[i] = 1
            real = h[i - 1]
            for j, w in near[i]:
                if not closed[j]:
                    real += w
            worst = max(worst, real)  # viz: close
            for j, w in near[i]:
                if not closed[j]:
                    load[j] -= w
                    heapq.heappush(heap, (h[j - 1], j))  # viz: lower
    return worst


def main():
    v = list(map(int, sys.stdin.read().split()))
    n, m = v[0], v[1]
    h = v[2:2 + n]
    sheets = list(zip(v[2 + n::3], v[3 + n::3], v[4 + n::3]))
    print(worst_load(h, sheets))


main()

import sys
import heapq


def quickest(n, roads, shut):
    best = {1: 0}
    heap = [(0, 1)]
    while heap:
        d, u = heapq.heappop(heap)
        if d > best[u]:
            continue
        for v, t in roads.get(u, []):
            if v not in shut and d + t < best.get(v, 10**18):
                best[v] = d + t
                heapq.heappush(heap, (d + t, v))
    return best.get(n, 10**18)


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, m = data[0], data[1]
    pay = data[2:2 + n]
    roads = {}
    for i in range(m):
        u, v, t = data[2 + n + 3 * i:5 + n + 3 * i]
        roads.setdefault(u, []).append((v, t))
        roads.setdefault(v, []).append((u, t))
    before = quickest(n, roads, set())
    if before == 10**18:
        print(0)
        return
    answer = -1
    for mask in range(1 << (n - 2)):
        shut = {r + 2 for r in range(n - 2) if mask >> r & 1}
        cost = sum(pay[r - 1] for r in shut)
        if (answer < 0 or cost < answer) and quickest(n, roads, shut) > before:
            answer = cost
    print(answer)


main()

import sys
import heapq


def fastest_unload(bays, cranes):
    # bays: list of (x, q). cranes: list of (l, r, s). Return the minutes, or -1.
    bays = sorted(bays)
    cranes = sorted(cranes)

    def feasible(t):
        heap, j, m = [], 0, len(cranes)
        for x, need in bays:
            while j < m and cranes[j][0] <= x:
                l, r, s = cranes[j]
                if t >= s:
                    heapq.heappush(heap, [s, t // s, r])
                j += 1
            while need:
                if not heap:
                    return False
                top = heap[0]
                if top[2] < x:
                    heapq.heappop(heap)
                    continue
                take = top[1] if top[1] < need else need
                need -= take
                top[1] -= take
                if not top[1]:
                    heapq.heappop(heap)
        return True

    low = 1
    high = sum(q for x, q in bays) * max(s for l, r, s in cranes)
    if not feasible(high):
        return -1
    while low < high:
        mid = (low + high) // 2
        ok = feasible(mid)  # viz: try
        if ok:
            high = mid
        else:
            low = mid + 1
    return low


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    bays = [(data[i], data[i + 1]) for i in range(2, 2 + 2 * n, 2)]
    base = 2 + 2 * n
    cranes = [(data[i], data[i + 1], data[i + 2]) for i in range(base, base + 3 * m, 3)]
    print(fastest_unload(bays, cranes))


main()

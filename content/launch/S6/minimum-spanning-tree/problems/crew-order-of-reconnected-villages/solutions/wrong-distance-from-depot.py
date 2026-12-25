import sys
import heapq


def crew_order(n, s, roads):
    # roads is a list of (u, v, c). Return (total cost, villages in the order reached).
    near = [[] for _ in range(n + 1)]
    for u, v, c in roads:
        near[u].append((c, v))
        near[v].append((c, u))
    reached = [False] * (n + 1)
    heap = [(0, 0, s)]
    order, total = [], 0
    while heap:
        d, c, v = heapq.heappop(heap)
        if not reached[v]:  # viz: pop
            reached[v] = True
            order.append(v)
            total += c
            for pair in near[v]:
                if not reached[pair[1]]:
                    heapq.heappush(heap, (d + pair[0], pair[0], pair[1]))
    return total, order


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, s = data[0], data[1], data[2]
    roads = [tuple(data[i:i + 3]) for i in range(3, 3 + 3 * m, 3)]
    total, order = crew_order(n, s, roads)
    print(len(order), total)
    print(*order)


main()

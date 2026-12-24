import sys
import heapq


def full_tank_trip(n, cap, price, roads):
    # price[1..n] are pump prices, roads are (u, v, len). Return the least money, or -1.
    graph = [[] for _ in range(n + 1)]
    for u, v, w in roads:
        graph[u].append((v, w))
        graph[v].append((u, w))
    size = cap + 1
    money = [-1] * ((n + 1) * size)
    money[size] = 0
    heap = [(0, size)]
    while heap:
        d, state = heapq.heappop(heap)
        if d > money[state]:
            continue
        u, f = divmod(state, size)
        if u == n:
            return d
        if f < cap:
            nd = d + price[u] * (cap - f)
            into = u * size + cap
            if money[into] == -1 or nd < money[into]:
                money[into] = nd  # viz: fill
                heapq.heappush(heap, (nd, into))
        for v, w in graph[u]:
            if w > f:
                continue
            into = v * size + f - w
            if money[into] == -1 or d < money[into]:
                money[into] = d  # viz: drive
                heapq.heappush(heap, (d, into))
    return -1


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, cap = data[:3]
    price = [0] + data[3:3 + n]
    roads = [tuple(data[3 + n + 3 * i:6 + n + 3 * i]) for i in range(m)]
    print(full_tank_trip(n, cap, price, roads))


main()

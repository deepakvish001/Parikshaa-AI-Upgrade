import sys
import heapq


def rescue_time(n, fare, price, need, paths):
    # need[0] is village 1. paths holds (u, v, w). Return the fewest minutes.
    bits = len(price)
    adj = [[] for _ in range(n)]
    for u, v, w in paths:
        adj[u - 1].append((v - 1, w))
        adj[v - 1].append((u - 1, w))
    lands = [[] for _ in range(1 << bits)]
    for i, s in enumerate(need):
        lands[s].append(i)
    far = [float("inf")] * (n + (1 << bits))
    far[0] = 0
    heap = [(0, 0)]

    def reach(node, time):
        if time < far[node]:
            far[node] = time
            heapq.heappush(heap, (time, node))

    while heap:
        d, x = heapq.heappop(heap)
        if d != far[x]:
            continue
        if x == n - 1:  # viz: take
            return d
        if x < n:
            reach(n + need[x], d + fare)
            for v, w in adj[x]:
                reach(v, d + w)
        else:
            s = x - n
            for v in lands[s]:
                reach(v, d)
            for b in range(bits):
                if not s >> b & 1:
                    reach(n + (s ^ (1 << b)), d + price[b])
    return -1


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, bits, fare = data[:4]
    price = data[4:4 + bits]
    need = data[4 + bits:4 + bits + n]
    at = 4 + bits + n
    paths = [tuple(data[at + 3 * i:at + 3 * i + 3]) for i in range(m)]
    print(rescue_time(n, fare, price, need, paths))


main()

import sys
import heapq


def earliest_arrival(n, highways):
    # highways: list of (u, v, t, f, p). Return the earliest minute at city n, or -1.
    graph = [[] for _ in range(n + 1)]
    for u, v, t, f, p in highways:
        graph[u].append((v, t, f, p))
    best = [-1] * (n + 1)
    best[1] = 0
    heap = [(0, 1)]
    while heap:
        now, u = heapq.heappop(heap)
        if now > best[u]:
            continue
        for v, t, f, p in graph[u]:
            leave = f if now <= f else f + (now - f + p - 1) // p * p
            arrive = leave + t
            if best[v] == -1 or arrive < best[v]:
                best[v] = arrive  # viz: ride
                heapq.heappush(heap, (arrive, v))
    return best[n]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[:2]
    highways = [tuple(data[2 + 5 * i:7 + 5 * i]) for i in range(m)]
    print(earliest_arrival(n, highways))


main()

import sys


def cheapest_trip(n, m, K, u, v, w):
    # Road j joins u[j] and v[j] with toll w[j]. Return the smallest amount from 1 to n, or -1.
    near = [[] for _ in range(n + 1)]
    for a, b, c in zip(u, v, w):
        near[a].append((b, c))
        near[b].append((a, c))
    best = -1
    for level in sorted({0, *w}):
        dist = [-1] * (n + 1)
        dist[1] = 0
        heap = [(0, 1)]
        while heap:
            d, at = heapq.heappop(heap)
            if d > dist[at]:
                continue
            if at == n:
                break
            for to, toll in near[at]:
                step = d + toll - level if toll > level else d
                if dist[to] < 0 or step < dist[to]:
                    dist[to] = step
                    heapq.heappush(heap, (step, to))
        if dist[n] < 0:
            return -1
        total = dist[n] + K * level
        if best < 0 or total < best:  # viz: try
            best = total
    return best


def main():
    data = sys.stdin.read().split()
    n, m, K = int(data[0]), int(data[1]), int(data[2])
    u = [int(x) for x in data[3:3 + 3 * m:3]]
    v = [int(x) for x in data[4:4 + 3 * m:3]]
    w = [int(x) for x in data[5:5 + 3 * m:3]]
    print(cheapest_trip(n, m, K, u, v, w))


import heapq
main()

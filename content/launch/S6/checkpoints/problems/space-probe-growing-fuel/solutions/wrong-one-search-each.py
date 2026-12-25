import sys


def main():
    import heapq
    d = sys.stdin.read().split()
    n, m, q = int(d[0]), int(d[1]), int(d[2])
    f = [0] + [int(x) for x in d[3:3 + n]]
    adj = [[] for _ in range(n + 1)]
    at = 3 + n
    for _ in range(m):
        u, v, w = int(d[at]), int(d[at + 1]), int(d[at + 2])
        adj[u].append((w, v))
        adj[v].append((w, u))
        at += 3
    for _ in range(q):
        s, fuel = int(d[at]), int(d[at + 1])
        at += 2
        seen = {s}
        fuel += f[s]
        heap = list(adj[s])
        heapq.heapify(heap)
        while heap and heap[0][0] <= fuel:
            _, v = heapq.heappop(heap)
            if v not in seen:
                seen.add(v)
                fuel += f[v]
                for e in adj[v]:
                    heapq.heappush(heap, e)
        print(fuel)


main()

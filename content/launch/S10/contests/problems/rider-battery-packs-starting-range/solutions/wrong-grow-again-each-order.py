import sys


def main():
    import heapq
    data = sys.stdin.read().split()
    n, m, q = int(data[0]), int(data[1]), int(data[2])
    b = [int(v) for v in data[3:3 + n]]
    near = [[] for _ in range(n)]
    at = 3 + n
    for _ in range(m):
        u, v, w = int(data[at]) - 1, int(data[at + 1]) - 1, int(data[at + 2])
        at += 3
        near[u].append((w, v))
        near[v].append((w, u))
    for _ in range(q):
        s, t = int(data[at]) - 1, int(data[at + 1]) - 1
        at += 2
        seen = {s}
        packs = b[s]
        need = 0
        heap = list(near[s])
        heapq.heapify(heap)
        while t not in seen and heap:
            w, v = heapq.heappop(heap)
            if v in seen:
                continue
            need = max(need, w - packs)
            seen.add(v)
            packs += b[v]
            for road in near[v]:
                heapq.heappush(heap, road)
        print(need if t in seen else -1)


main()

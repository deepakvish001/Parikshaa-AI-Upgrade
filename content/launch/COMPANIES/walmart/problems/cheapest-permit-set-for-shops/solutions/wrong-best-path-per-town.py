import sys


def min_permit_fee(n, need, shops, roads):
    # roads is a list of (u, v, mask). Return the smallest fee, or -1.
    graph = [[] for _ in range(n + 1)]
    for u, v, mask in roads:
        graph[u].append((v, mask))
        graph[v].append((u, mask))

    def enough(have):
        seen = bytearray(n + 1)
        seen[1] = 1
        todo = [1]
        while todo:
            x = todo.pop()
            for y, mask in graph[x]:
                if not seen[y] and mask & have == mask:
                    seen[y] = 1
                    todo.append(y)
        return sum(seen[c] for c in shops) >= need

    import heapq
    best = {}
    heap = [(0, 1)]
    while heap:
        d, x = heapq.heappop(heap)
        if x in best:
            continue
        best[x] = d
        for y, mask in graph[x]:
            if y not in best:
                heapq.heappush(heap, (d | mask, y))
    got = sorted(best[c] for c in shops if c in best)
    if len(got) < need:
        return -1
    answer = 0
    for value in got[:need]:
        answer |= value
    return answer
    have = 0
    for road in roads:
        have |= road[2]
    if not enough(have):
        return -1
    for bit in range(19, -1, -1):
        if have >> bit & 1:
            smaller = have ^ (1 << bit)
            ok = enough(smaller)  # viz: try
            if ok:
                have = smaller  # viz: drop
    return have


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, s, need = data[:4]
    shops = data[4:4 + s]
    it = iter(data[4 + s:])
    roads = list(zip(it, it, it))
    print(min_permit_fee(n, need, shops, roads))


main()

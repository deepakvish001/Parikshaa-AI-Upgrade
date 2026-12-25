import sys


def count_routes(n, roads):
    # roads is a list of (u, v, t). Return the number of fastest routes from 1 to n, mod 1000000007.
    near = [[] for _ in range(n + 1)]
    for u, v, t in roads:
        near[u].append((v, t))
        near[v].append((u, t))
    best = [10**18] * (n + 1)
    ways = [0] * (n + 1)
    best[1], ways[1] = 0, 1
    heap = [(0, 1)]
    while heap:
        d, u = heapq.heappop(heap)  # viz: take
        if d > best[u]:
            continue
        for v, t in near[u]:
            total = d + t
            if total < best[v]:
                best[v], ways[v] = total, ways[u]
                heapq.heappush(heap, (total, v))
            elif total == best[v]:
                ways[v] = (ways[v] + ways[u]) % 1000000007
    if best[n] == 10**18:
        return 0
    found = 0
    stack = [n]
    while stack:
        v = stack.pop()
        if v == 1:
            found += 1
            continue
        for u, t in near[v]:
            if best[u] + t == best[v]:
                stack.append(u)
    return found % 1000000007


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    roads = [(int(data[2 + 3 * i]), int(data[3 + 3 * i]), int(data[4 + 3 * i])) for i in range(m)]
    print(count_routes(n, roads))


import heapq

main()

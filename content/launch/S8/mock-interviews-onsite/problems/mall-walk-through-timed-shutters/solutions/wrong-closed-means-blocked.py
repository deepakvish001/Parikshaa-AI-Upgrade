import sys


def fastest_walk(n, lanes):
    # lanes: list of (x, y, w, p, c). Return the earliest arrival at n or -1.
    near = [[] for _ in range(n + 1)]
    for x, y, w, p, c in lanes:
        near[x].append((y, w, p, c))
        near[y].append((x, w, p, c))
    best = [-1] * (n + 1)
    best[1] = 0
    heap = [(0, 1)]
    while heap:
        t, at = heapq.heappop(heap)  # viz: pop
        if at == n:
            return t
        if t > best[at]:
            continue
        for to, w, p, c in near[at]:
            r = t % (p + c)
            if r >= p:
                continue
            arrive = t + w
            if best[to] < 0 or arrive < best[to]:
                best[to] = arrive
                heapq.heappush(heap, (arrive, to))
    return -1


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[:2]
    print(fastest_walk(n, [data[2 + 5 * i:7 + 5 * i] for i in range(m)]))


import heapq

main()

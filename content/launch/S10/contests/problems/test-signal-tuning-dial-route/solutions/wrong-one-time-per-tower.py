import sys
import heapq


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, D, a, b, s = data[:6]
    roads = [[] for _ in range(n + 1)]
    for i in range(6, 6 + 4 * m, 4):
        u, v, t, c = data[i:i + 4]
        roads[u].append((v, t, c))
        roads[v].append((u, t, c))
    best = {(1, s): 0}
    done = set()
    heap = [(0, 1, s)]
    while heap:
        d, u, x = heapq.heappop(heap)
        if u == n:
            print(d)
            return
        if u in done:
            continue
        done.add(u)
        for v, t, c in roads[u]:
            turn = min(a * ((c - x) % D), b * ((x - c) % D))
            nd = d + turn + t
            if nd < best.get((v, c), nd + 1):
                best[(v, c)] = nd
                heapq.heappush(heap, (nd, v, c))
    print(-1)


main()

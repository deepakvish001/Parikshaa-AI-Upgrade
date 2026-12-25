import sys
import heapq


def best_chance(n, paths, s, t):
    # paths is a list of (u, v, p). Return the highest chance from s to t, from 0 to 1.
    near = [[] for _ in range(n + 1)]
    for u, v, p in paths:
        near[u].append((v, p / 100))
        near[v].append((u, p / 100))
    best = [0.0] * (n + 1)
    best[s] = 1.0
    heap = [(-1.0, s)]
    while heap:
        minus, u = heapq.heappop(heap)
        chance = -minus
        if chance < best[u]:
            continue
        if u == t:
            return chance  # viz: done
        for v, q in near[u]:
            c = chance * q
            if c > 0 and best[v] == 0:
                best[v] = c  # viz: better
                heapq.heappush(heap, (-c, v))
    return 0.0


def main():
    data = sys.stdin.read().split()
    n, m, s, t = (int(x) for x in data[:4])
    paths = [(int(data[4 + 3 * i]), int(data[5 + 3 * i]), int(data[6 + 3 * i])) for i in range(m)]
    print("%.9f" % best_chance(n, paths, s, t))


main()

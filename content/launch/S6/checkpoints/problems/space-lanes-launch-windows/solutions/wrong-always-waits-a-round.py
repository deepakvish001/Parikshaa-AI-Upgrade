import sys
import heapq


def earliest_arrival(n, lanes):
    # lanes is a list of (u, v, t, p). Return the earliest minute on planet n, or -1.
    adj = [[] for _ in range(n + 1)]
    for u, v, t, p in lanes:
        adj[u].append((v, t, p))
        adj[v].append((u, t, p))
    best = [-1] * (n + 1)
    done = [False] * (n + 1)
    best[1] = 0
    heap = [(0, 1)]
    while heap:
        d, x = heapq.heappop(heap)
        if done[x]:
            continue
        done[x] = True  # viz: settle
        for y, t, p in adj[x]:
            arrive = (d // p + 1) * p + t if d else t
            if best[y] < 0 or arrive < best[y]:
                best[y] = arrive  # viz: better
                heapq.heappush(heap, (arrive, y))
    return best[n]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    lanes = [tuple(data[2 + 4 * i:6 + 4 * i]) for i in range(m)]
    print(earliest_arrival(n, lanes))


main()

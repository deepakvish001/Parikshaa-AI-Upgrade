import sys


def quickest_trip(n, temple, paths):
    # paths holds (u, v, w). Return the fewest minutes, or -1.
    near = [[] for _ in range(n + 1)]
    for i, (u, v, w) in enumerate(paths):
        near[u].append((v, w, i))
        near[v].append((u, w, i))
    first = [None] * (2 * n + 2)
    done = [False] * (2 * n + 2)
    heap = [(0, 1, temple == 1, -1)]
    while heap:
        d, at, has, came = heapq.heappop(heap)
        key = 2 * at + has
        if done[key]:
            continue
        if first[key] is None:
            if at == n and has:
                return d
            first[key] = came  # viz: take
            back = -1 if came < 0 else paths[came][0] + paths[came][1] - at
            steps = [e for e in near[at] if e[0] != back]
        else:
            if first[key] == came:
                continue
            done[key] = True
            skipped = first[key]
            if skipped < 0:
                continue
            u, v, w = paths[skipped]
            other = -1 if came < 0 else paths[came][0] + paths[came][1] - at
            steps = [(u + v - at, w, skipped)] if u + v - at != other else []
        for to, w, i in steps:
            nxt = has or to == temple
            if not done[2 * to + nxt]:
                heapq.heappush(heap, (d + w, to, nxt, i))
    return -1


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, p = data[:3]
    paths = [tuple(data[3 + 3 * i:6 + 3 * i]) for i in range(m)]
    print(quickest_trip(n, p, paths))


import heapq
main()

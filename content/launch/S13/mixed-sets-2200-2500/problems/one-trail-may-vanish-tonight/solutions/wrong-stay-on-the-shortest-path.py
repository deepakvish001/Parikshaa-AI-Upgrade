import sys
from heapq import heappop, heappush


def safe_time(n, m, trails):
    # trails[i] = (u, v, w). Return the safe time from camp 1 to camp n, or -1.
    far = 1 << 60
    beside = [[] for _ in range(n + 1)]
    for i, (u, v, w) in enumerate(trails):
        beside[u].append((v, w, i))
        beside[v].append((u, w, i))
    dist = [far] * (n + 1)
    dist[n] = 0
    parent = [0] * (n + 1)
    tree = [-1] * (n + 1)  # the trail to the parent
    heap = [(0, n)]
    while heap:
        d, v = heappop(heap)
        if d > dist[v]:
            continue
        for u, w, i in beside[v]:
            if d + w < dist[u]:
                dist[u] = d + w
                parent[u] = v
                tree[u] = i
                heappush(heap, (d + w, u))
    others = []
    for i, (u, v, w) in enumerate(trails):
        if dist[u] < far and tree[u] != i and tree[v] != i:
            others.append((dist[u] + dist[v] + w, u, v))
    others.sort()
    top = list(range(n + 1))  # leads to the nearest camp above that has no detour yet

    def find(x):
        while top[x] != x:
            top[x] = top[top[x]]
            x = top[x]
        return x

    detour = [far] * (n + 1)
    detour[n] = 0
    for ring, u, v in others:
        u, v = find(u), find(v)
        while u != v:
            if dist[u] < dist[v]:
                u, v = v, u
            detour[u] = ring - dist[u]  # viz: detour
            top[u] = parent[u]
            u = find(u)
    v, walked, answer = 1, 0, 0
    while v != n and v:
        answer = max(answer, walked + detour[v])
        walked = dist[1] - dist[parent[v]]
        v = parent[v]
    return answer if answer < far // 2 and dist[1] < far else -1
    safe = [far] * (n + 1)
    done = [False] * (n + 1)
    heap = [(0, n)]
    safe[n] = 0
    while heap:
        d, v = heappop(heap)
        if done[v]:
            continue
        done[v] = True
        if v == 1:
            return d
        for u, w, _ in beside[v]:
            worst = max(d + w, detour[u])
            if worst < safe[u]:
                safe[u] = worst
                heappush(heap, (worst, u))
    return -1


def main():
    data = [int(t) for t in sys.stdin.read().split()]
    print(safe_time(data[0], data[1], list(zip(data[2::3], data[3::3], data[4::3]))))


main()

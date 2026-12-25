import sys


def main():
    import heapq
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    start = tuple(data[1:])
    goal = tuple(range(1, n + 1))
    best = {start: 0}
    parent = {}
    heap = [(0, start)]
    while heap:
        cost, s = heapq.heappop(heap)
        if s == goal:
            break
        if cost > best[s]:
            continue
        for i in range(n):
            for j in range(i + 1, n):
                t = list(s)
                t[i], t[j] = t[j], t[i]
                t = tuple(t)
                c = cost + j - i
                if c < best.get(t, 10**9):
                    best[t] = c
                    parent[t] = (s, i + 1, j + 1)
                    heapq.heappush(heap, (c, t))
    path = []
    s = goal
    while s != start:
        s, i, j = parent[s]
        path.append((i, j))
    print(len(path))
    for i, j in reversed(path):
        print(i, j)


main()

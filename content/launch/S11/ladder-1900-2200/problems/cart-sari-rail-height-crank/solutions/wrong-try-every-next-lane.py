import sys


def main():
    import heapq

    data = sys.stdin.read().split()
    n, m, up, down = int(data[0]), int(data[1]), int(data[2]), int(data[3])
    near = [[] for _ in range(n + 1)]
    for i in range(m):
        a, b, length, h = (int(x) for x in data[4 + 4 * i:8 + 4 * i])
        near[a].append((b, length, h))
        near[b].append((a, length, h))
    best = {(1, 0): 0}
    heap = [(0, 1, 0)]
    while heap:
        d, x, at = heapq.heappop(heap)
        if d > best[x, at]:
            continue
        if x == n:
            print(d)
            return
        for y, length, h in near[x]:
            turn = 0 if at == 0 else (h - at) * up if h > at else (at - h) * down
            if d + turn + length < best.get((y, h), 1 << 62):
                best[y, h] = d + turn + length
                heapq.heappush(heap, (d + turn + length, y, h))
    print(-1)


main()

import sys
import heapq


def cheapest_trip(n, a, b, length, h, up, down):
    # lane i joins a[i] and b[i], costs length[i] and needs rail height h[i]. Return the least effort or -1.
    if n == 1:
        return 0
    spots = sorted(set(zip(a, h)) | set(zip(b, h)))
    ident = {spot: i for i, spot in enumerate(spots)}
    near = [[] for _ in spots]
    for x, y, cost, z in zip(a, b, length, h):
        p, q = ident[x, z], ident[y, z]
        near[p].append((q, cost))
        near[q].append((p, cost))
    for i in range(len(spots) - 1):
        stall, low = spots[i]
        if spots[i + 1][0] == stall:
            high = spots[i + 1][1]
            near[i].append((i + 1, (high - low) * up))
            near[i + 1].append((i, (high - low) * down))
    far = 1 << 62
    dist = [far] * len(spots)
    heap = []
    for i, (stall, _) in enumerate(spots):
        if stall == 1:
            dist[i] = 0
            heap.append((0, i))
    while heap:
        d, x = heapq.heappop(heap)
        if d > dist[x]:
            continue
        if spots[x][0] == n:
            return d  # viz: done
        for y, cost in near[x]:
            if d + cost < dist[y]:
                dist[y] = d + cost  # viz: relax
                heapq.heappush(heap, (d + cost, y))
    return -1


def main():
    data = sys.stdin.read().split()
    n, up, down = int(data[0]), int(data[2]), int(data[3])
    a = [int(x) for x in data[4::4]]
    b = [int(x) for x in data[5::4]]
    length = [int(x) for x in data[6::4]]
    h = [int(x) for x in data[7::4]]
    print(cheapest_trip(n, a, b, length, h, up, down))


main()

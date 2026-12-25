import sys


def earliest_arrival(n, u, v, length, g, r):
    # Return the earliest arrival second at junction n, or -1.
    near = [[] for _ in range(n + 1)]
    for i in range(len(u)):
        near[u[i]].append((v[i], length[i], g[i], r[i]))
        near[v[i]].append((u[i], length[i], g[i], r[i]))
    best = [-1] * (n + 1)
    best[1] = 0
    heap = [(0, 1)]
    while heap:
        time, x = heapq.heappop(heap)
        if time > best[x]:
            continue
        if x == n:  # viz: pop
            return time
        for y, road, green, red in near[x]:
            wait = time % (green + red)
            start = time if wait < green else time + green + red - wait
            if best[y] < 0 or start + road < best[y]:
                best[y] = start + road
                heapq.heappush(heap, (best[y], y))
    return -1


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    print(earliest_arrival(data[0], data[2::5], data[3::5], data[4::5], data[5::5], data[6::5]))


import heapq

main()

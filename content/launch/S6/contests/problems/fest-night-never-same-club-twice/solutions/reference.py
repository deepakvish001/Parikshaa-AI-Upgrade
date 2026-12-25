import sys


def quickest_walk(n, u, v, w, c):
    # Lane i joins u[i] and v[i], takes w[i] minutes and belongs to club c[i]. Return the minutes or -1.
    lanes = [[] for _ in range(n + 1)]
    for i in range(len(u)):
        lanes[u[i]].append((v[i], w[i], c[i]))
        lanes[v[i]].append((u[i], w[i], c[i]))
    arrivals = [0] * (n + 1)
    came_by = [0] * (n + 1)
    queue = [(0, 1, 0)]
    while queue:
        time, at, club = heapq.heappop(queue)
        if arrivals[at] == 2 or (arrivals[at] == 1 and came_by[at] == club):
            continue
        arrivals[at], came_by[at] = arrivals[at] + 1, club  # viz: open
        if at == n:
            return time
        for to, minutes, other in lanes[at]:
            if other != club and arrivals[to] < 2:
                heapq.heappush(queue, (time + minutes, to, other))
    return -1


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    rest = [int(x) for x in data[2:]]
    print(quickest_walk(n, rest[0::4], rest[1::4], rest[2::4], rest[3::4]))


import heapq

main()

import sys


def quickest_walk(n, u, v, w, c):
    # Lane i joins u[i] and v[i], takes w[i] minutes and belongs to club c[i]. Return the minutes or -1.
    lanes = [[] for _ in range(n + 1)]
    for i in range(len(u)):
        lanes[u[i]].append((v[i], w[i], c[i]))
        lanes[v[i]].append((u[i], w[i], c[i]))
    done = set()
    best = {}
    queue = [(0, 1, 0)]
    while queue:
        time, at, club = heapq.heappop(queue)
        if (at, club) in done:
            continue
        done.add((at, club))

        if at == n:
            return time
        for to, minutes, other in lanes[at]:
            if other != club and time + minutes < best.get((to, other), 10**18):
                best[(to, other)] = time + minutes
                heapq.heappush(queue, (time + minutes, to, other))
    return -1


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    rest = [int(x) for x in data[2:]]
    print(quickest_walk(n, rest[0::4], rest[1::4], rest[2::4], rest[3::4]))


import heapq

main()

import sys
import heapq


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n = data[0]
    start = tuple(data[1:n + 1])
    goal = tuple(data[n + 1:2 * n + 1])
    rest = data[2 * n + 1:]
    roads = [(rest[i] - 1, rest[i + 1] - 1, rest[i + 2]) for i in range(0, 3 * n, 3)]
    best = {start: 0}
    came = {}
    heap = [(0, start)]
    while heap:
        cost, state = heapq.heappop(heap)
        if cost > best[state]:
            continue
        if state == goal:
            break
        for u, v, c in roads:
            for x, y in ((u, v), (v, u)):
                for w in range(1, state[x] + 1):
                    then = list(state)
                    then[x] -= w
                    then[y] += w
                    then = tuple(then)
                    if cost + c < best.get(then, 10**18):
                        best[then] = cost + c
                        came[then] = (state, x + 1, y + 1, w)
                        heapq.heappush(heap, (cost + c, then))
    trips = []
    while goal != start:
        goal, x, y, w = came[goal]
        trips.append((x, y, w))
    print(len(trips))
    for trip in reversed(trips):
        print(*trip)


main()

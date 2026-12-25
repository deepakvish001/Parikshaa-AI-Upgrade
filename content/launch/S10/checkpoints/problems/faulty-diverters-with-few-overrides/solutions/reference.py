import sys
from heapq import heappop, heappush


def guaranteed_time(n, k, faulty, belts):
    # faulty is a string of 0 and 1 (index 0 is junction 1); belts is a list of (u, v, w). Return T or -1.
    wide = k + 1
    back = [[] for _ in range(n + 1)]
    out = [0] * (n + 1)
    for u, v, w in belts:
        back[v].append((u, w))
        out[u] += 1
    never = float("inf")
    best = [never] * ((n + 1) * wide)
    seen = [0] * ((n + 1) * wide)
    worst = [0] * ((n + 1) * wide)
    heap = []

    def relax(state, value):
        if value < best[state]:
            best[state] = value
            heappush(heap, (value, state))

    for j in range(wide):
        relax(n * wide + j, 0)
    goal = wide + k
    while heap:
        d, state = heappop(heap)
        if d > best[state]:
            continue
        if state == goal:
            return d
        v, j = divmod(state, wide)  # viz: pop
        for u, w in back[v]:
            if u == n:
                continue
            here = u * wide + j
            if faulty[u - 1] == "0":
                relax(here, d + w)
                continue
            if j < k:
                relax(here + 1, d + w)
            seen[here] += 1
            worst[here] = max(worst[here], d + w)
            if seen[here] == out[u]:
                relax(here, worst[here])
    return -1


def main():
    data = sys.stdin.read().split()
    n, m, k = int(data[0]), int(data[1]), int(data[2])
    faulty = data[3]
    numbers = list(map(int, data[4:4 + 3 * m]))
    belts = [tuple(numbers[3 * i:3 * i + 3]) for i in range(m)]
    print(guaranteed_time(n, k, faulty, belts))


main()

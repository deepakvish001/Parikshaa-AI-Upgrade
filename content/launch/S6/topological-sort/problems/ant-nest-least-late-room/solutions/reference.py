import sys


def smallest_lateness(t, d, rules):
    # t[i], d[i] belong to room i + 1; rules is a list of (u, v). Return the value or -1.
    n = len(t)
    before = [[] for _ in range(n)]
    later = [0] * n
    for u, v in rules:
        before[v - 1].append(u - 1)
        later[u - 1] += 1
    free = [(-d[i], i) for i in range(n) if later[i] == 0]
    heapq.heapify(free)
    hour = sum(t)
    worst = 0
    placed = 0
    while free:
        room = heapq.heappop(free)[1]
        worst = max(worst, hour - d[room])  # viz: last
        hour -= t[room]
        placed += 1
        for u in before[room]:
            later[u] -= 1
            if later[u] == 0:
                heapq.heappush(free, (-d[u], u))
    return worst if placed == n else -1


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    t = [int(x) for x in data[2:2 + n]]
    d = [int(x) for x in data[2 + n:2 + 2 * n]]
    rest = data[2 + 2 * n:]
    rules = [(int(rest[2 * i]), int(rest[2 * i + 1])) for i in range(m)]
    print(smallest_lateness(t, d, rules))


import heapq

main()

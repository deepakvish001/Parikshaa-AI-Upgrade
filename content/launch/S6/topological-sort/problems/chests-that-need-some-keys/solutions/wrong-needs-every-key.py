import sys


def open_chests(need, keys):
    # need[i] is k of chest i + 1; keys is a list of (u, v). Return the chests in order.
    n = len(need)
    inside = [[] for _ in range(n + 1)]
    for u, v in keys:
        inside[u].append(v)
    held = [0] * (n + 1)
    for u, v in keys:
        held[v] += 1
    left = [0] + [max(held[c], need[c - 1]) if need[c - 1] else 0 for c in range(1, n + 1)]
    ready = [c for c in range(1, n + 1) if left[c] == 0]
    heapq.heapify(ready)
    order = []
    while ready:
        chest = heapq.heappop(ready)
        order.append(chest)  # viz: open
        for v in inside[chest]:
            left[v] -= 1
            if left[v] == 0:
                heapq.heappush(ready, v)
    return order


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    need = [int(x) for x in data[2:2 + n]]
    rest = data[2 + n:]
    keys = [(int(rest[2 * i]), int(rest[2 * i + 1])) for i in range(m)]
    order = open_chests(need, keys)
    print(len(order))
    if order:
        print(*order)


import heapq

main()

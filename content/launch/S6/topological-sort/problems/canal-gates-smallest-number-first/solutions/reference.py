import sys


def open_order(n, rules):
    # rules is a list of (u, v): gate u before gate v. Return the order.
    after = [[] for _ in range(n + 1)]
    waiting = [0] * (n + 1)
    for u, v in rules:
        after[u].append(v)
        waiting[v] += 1
    ready = [g for g in range(1, n + 1) if waiting[g] == 0]
    heapq.heapify(ready)
    order = []
    while ready:
        gate = heapq.heappop(ready)
        order.append(gate)  # viz: open
        for v in after[gate]:
            waiting[v] -= 1
            if waiting[v] == 0:
                heapq.heappush(ready, v)
    return order


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    rules = [(int(data[2 + 2 * i]), int(data[3 + 2 * i])) for i in range(m)]
    print(*open_order(n, rules))


import heapq

main()

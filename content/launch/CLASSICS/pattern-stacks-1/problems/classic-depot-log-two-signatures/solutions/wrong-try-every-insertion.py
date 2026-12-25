import sys
import heapq


def step(depth, half, mark):
    if mark == "(":
        return (depth + 1, 0) if not half else None
    if half:
        return (depth - 1, 0)
    return (depth, 1) if depth else None


def spread(best, limit):
    heap = [(cost, state) for state, cost in best.items()]
    heapq.heapify(heap)
    while heap:
        cost, (depth, half) = heapq.heappop(heap)
        if cost > best[(depth, half)]:
            continue
        for mark in "()":
            to = step(depth, half, mark)
            if to and to[0] <= limit and cost + 1 < best.get(to, 10**9):
                best[to] = cost + 1
                heapq.heappush(heap, (cost + 1, to))
    return best


def main():
    log = sys.stdin.read().strip()
    limit = len(log) + 1
    best = {(0, 0): 0}
    for mark in log:
        after = {}
        for (depth, half), cost in spread(best, limit).items():
            to = step(depth, half, mark)
            if to and cost < after.get(to, 10**9):
                after[to] = cost
        best = after
    print(spread(best, limit)[(0, 0)])


main()

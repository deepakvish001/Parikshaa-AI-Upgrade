import sys
import heapq


def level_cost(a, up, down):
    # Return the smallest total cost so that the heights never rise.
    heap = []
    total = 0
    ceiling = None
    for x, u, d in zip(a, up, down):
        if ceiling is None or x <= ceiling:
            ceiling = x
        else:
            total += d * (x - ceiling)
    return total
    for x, u, d in zip(a, up, down):
        heapq.heappush(heap, (x, u + d))  # viz: add
        need = d
        while need > 0:
            low, w = heapq.heappop(heap)
            take = min(need, w)
            total += take * (x - low)  # viz: pay
            need -= take
            if w > take:
                heapq.heappush(heap, (low, w - take))
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    print(level_cost(data[1:n + 1], data[n + 1:2 * n + 1], data[2 * n + 1:]))


main()

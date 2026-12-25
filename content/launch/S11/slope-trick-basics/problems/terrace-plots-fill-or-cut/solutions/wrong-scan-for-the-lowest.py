import sys
import heapq


def level_cost(a, up, down):
    # Return the smallest total cost so that the heights never rise.
    heap = []
    total = 0
    for x, u, d in zip(a, up, down):
        heap.append((x, u + d))
        need = d
        while need > 0:
            low, w = min(heap)
            heap.remove((low, w))
            take = min(need, w)
            total += take * (x - low)  # viz: pay
            need -= take
            if w > take:
                heap.append((low, w - take))
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    print(level_cost(data[1:n + 1], data[n + 1:2 * n + 1], data[2 * n + 1:]))


main()

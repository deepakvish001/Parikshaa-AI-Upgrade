import heapq
import sys


def serve(k, customers):
    heap = [(0, -number) for number in range(k, 0, -1)]
    result = []
    for a, d in customers:
        free, number = heap[0]
        end = max(free, a) + d
        heapq.heapreplace(heap, (end, number))
        result.append((-number, end))
    return result


def main():
    data = iter(map(int, sys.stdin.read().split()))
    k, n = next(data), next(data)
    customers = [(next(data), next(data)) for _ in range(n)]
    out = [f"{counter} {end}" for counter, end in serve(k, customers)]
    print("\n".join(out))


main()

import sys
import heapq


def main():
    data = list(map(int, sys.stdin.read().split()))
    k, q = data[0], data[1]
    plan = []
    for i in range(q):
        kind, a = data[2 + 2 * i], data[3 + 2 * i]
        if kind == 1:
            plan.append(a)
        else:
            plan.remove(a)
        heap = sorted(plan)
        while len(heap) > 1:
            last = 0
            for _ in range(min(k, len(heap))):
                last = heapq.heappop(heap)
            heapq.heappush(heap, last + 1)
        print(heap[0])


main()

import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    where = list(range(n + 1))
    free = set()
    heap = []
    for i in range(q):
        t, x = data[2 + 2 * i], data[3 + 2 * i]
        if t == 1:
            free.add(where[x])
            heapq.heappush(heap, where[x])
            where[x] = 0
        else:
            if x in free:
                h = x
            else:
                while heap[0] not in free:
                    heapq.heappop(heap)
                h = heapq.heappop(heap)
            free.discard(h)
            where[x] = h
            print(h)
    print(sum(1 for x in range(1, n + 1) if where[x] not in (0, x)))


import heapq

main()

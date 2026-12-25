import sys
from heapq import heapify, heappop, heappush
from itertools import islice


def rings(bells):
    heap = list(bells)
    heapify(heap)
    for _ in range(1000):
        now = heap[0][0]
        count = 0
        while heap[0][0] == now:
            _, gap = heappop(heap)
            heappush(heap, (now + gap, gap))
            count += 1
        yield now, count


def main():
    data = iter(sys.stdin.read().split())
    a, b, q = int(next(data)), int(next(data)), int(next(data))
    lanes = []
    for size in (a, b):
        bells = [(int(next(data)), int(next(data))) for _ in range(size)]
        lanes.append(rings(bells))
    for _ in range(q):
        lane, k = int(next(data)), int(next(data))
        got = islice(lanes[lane - 1], k)
        print(" ".join(f"{t}:{c}" for t, c in got))


main()

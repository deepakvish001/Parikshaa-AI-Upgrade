import sys
from heapq import heapify, heappop, heappush
from itertools import islice


def rings(bells):
    # yield (minute, how_many) for ever
    yield from ()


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

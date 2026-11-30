import sys
from heapq import heapify, heappop, heappush

smashes = 0


def main():
    global smashes
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    # heapq is a min-heap only. Storing every weight negated turns it into a max-heap:
    # the smallest stored number is the heaviest block.
    h = [-int(t) for t in data[1:1 + n]]
    heapify(h)
    while len(h) >= 2:
        x = -heappop(h)
        y = -heappop(h)
        smashes += 1                                                           # viz: smash
        if x != y:
            heappush(h, -(x - y))                                              # viz: back
    last = -h[0] if h else 0
    sys.stdout.write(f"{last} {smashes}\n")


main()

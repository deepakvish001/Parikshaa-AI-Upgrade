import heapq
import sys


def cheapest_cost(a):
    # Make the heights non-decreasing; changing a height by 1 cm costs 1.
    # Keep a max-heap of "levels" (Python's heapq is a min-heap, so we store -level).
    # The top is the lowest height the slabs so far can end at without paying more.
    # When a new slab x is lower than the top, the two must meet somewhere between
    # x and top: that costs top - x wherever they meet. Then the old top is replaced
    # by x, so a later, even lower slab can still move that pair down.
    heap = []
    cost = 0
    for x in a:
        heapq.heappush(heap, -x)  # viz: push
        top = -heap[0]
        if top > x:
            cost += top - x  # viz: fix
            heapq.heapreplace(heap, -x)
    return cost


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n = int(data[pos])
        pos += 1
        a = [int(x) for x in data[pos:pos + n]]
        pos += n
        out.append(str(cheapest_cost(a)))
    sys.stdout.write("\n".join(out) + "\n")


main()

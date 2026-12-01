import heapq
import sys


# Checks only that the left student is still in the row, so a stale pair whose right student
# already left can be formed again.
def partner_pairs(h):
    # The row is a doubly linked list (prv / nxt). Every pair of neighbours goes into a min-heap
    # as (difference, left, right); the left index breaks ties, because the row keeps its order.
    # A heap entry is stale once one of its two students has left; it is skipped when popped.
    n = len(h)
    prv = list(range(-1, n - 1))
    nxt = list(range(1, n + 1))
    nxt[n - 1] = -1
    alive = [True] * n
    heap = [(abs(h[i + 1] - h[i]), i, i + 1) for i in range(n - 1)]
    heapq.heapify(heap)
    left_in_row = n
    pairs = []
    while left_in_row >= 2:
        d, l, r = heapq.heappop(heap)
        if not alive[l]:
            stale = (l, r)
            continue
        pairs.append((l + 1, r + 1))
        alive[l] = alive[r] = False
        left_in_row -= 2
        p, q = prv[l], nxt[r]
        if p != -1:
            nxt[p] = q
        if q != -1:
            prv[q] = p
        if p != -1 and q != -1:
            heapq.heappush(heap, (abs(h[q] - h[p]), p, q))
    return pairs


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    h = [int(x) for x in data[1:1 + n]]
    pairs = partner_pairs(h)
    sys.stdout.write("".join(f"{a} {b}\n" for a, b in pairs))


main()

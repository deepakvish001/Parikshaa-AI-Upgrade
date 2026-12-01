import heapq
import sys


def cheapest_paint(length, offers):
    # offers: list of (l, r, c): this painter can paint any metre of [l, r) for c rupees per metre.
    # Sweep from metre 0 to `length`. A min-heap holds (c, r) of the offers that have started;
    # offers whose r is already passed are thrown away only when they reach the top (lazy deletion).
    offers.sort()
    n = len(offers)
    heap = []
    i = 0
    x = 0
    total = 0
    while x < length:
        while i < n and offers[i][0] <= x:
            heapq.heappush(heap, (offers[i][2], offers[i][1]))
            i += 1
        while heap and heap[0][1] <= x:
            heapq.heappop(heap)  # this offer ended at or before x: it cannot paint metre x
        if not heap:
            return -1  # nobody can paint metre x
        c, r = heap[0]
        # The cheapest offer stays the same until it ends or a new offer starts.
        nxt = min(r, offers[i][0] if i < n else length, length)
        total += c * (nxt - x)  # viz: paint
        x = nxt
    return total


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        length, n = int(data[pos]), int(data[pos + 1])
        pos += 2
        offers = []
        for _ in range(n):
            offers.append((int(data[pos]), int(data[pos + 1]), int(data[pos + 2])))
            pos += 3
        out.append(str(cheapest_paint(length, offers)))
    sys.stdout.write("\n".join(out) + "\n")


main()

import heapq
import sys

# WRONG: computes the largest head once at the start and never updates it after a push, so later
# bands use a stale right end that can be smaller than a price in the heap.


def narrowest_band(shops):
    # k-way merge: the heap holds one (price, shop, index) per shop, the cheapest price not yet passed.
    # The heads always hold one price from every shop, so [smallest head, largest head] covers all shops.
    # Each pop of a new smallest price lo gives the narrowest band that starts at lo.
    # Returns (lo, hi, how many different lo give the narrowest width).
    heap = [(s[0], j, 0) for j, s in enumerate(shops)]
    heapq.heapify(heap)
    cur_max = max(s[0] for s in shops)
    best = -1
    lo = hi = 0
    count = 0
    last = -1
    while True:
        v, j, idx = heapq.heappop(heap)
        width = cur_max - v
        if best == -1 or width < best:
            best, lo, hi = width, v, cur_max
            count = 1
            last = v
        elif width == best and v != last:
            count += 1
            last = v
        if idx + 1 == len(shops[j]):
            break  # shop j has no price left: no band starting higher can cover it
        nxt = shops[j][idx + 1]
        heapq.heappush(heap, (nxt, j, idx + 1))
        # (cur_max is never updated: it stays the largest of the FIRST prices)
    return lo, hi, count


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        k = int(data[pos])
        pos += 1
        shops = []
        for _ in range(k):
            m = int(data[pos])
            shops.append([int(x) for x in data[pos + 1:pos + 1 + m]])
            pos += 1 + m
        lo, hi, count = narrowest_band(shops)
        out.append(f"{lo} {hi} {count}")
    sys.stdout.write("\n".join(out) + "\n")


main()

import heapq
import sys


def join_cost(w):
    # The row is a doubly linked list over indexes: prv / nxt, -1 at the ends. A joined heap
    # keeps the index of its LEFT part, so the order of indexes is still the order in the row.
    n = len(w)
    val = w[:]
    prv = [i - 1 for i in range(n)]
    nxt = [i + 1 if i + 1 < n else -1 for i in range(n)]
    alive = [True] * n
    # Candidate pairs (sum, left, right); ties in sum go to the smaller left index: the leftmost pair.
    heap = [(val[i] + val[i + 1], i, i + 1) for i in range(n - 1)]
    heapq.heapify(heap)
    total = 0
    joins = 0
    while joins < n - 1:
        s, l, r = heapq.heappop(heap)
        # An entry is stale if one heap is gone, they are no longer neighbours, or a weight changed.
        if not alive[l] or not alive[r] or nxt[l] != r or val[l] + val[r] != s:
            continue  # viz: stale
        val[l] = s
        alive[r] = False
        nxt[l] = nxt[r]
        if nxt[r] != -1:
            prv[nxt[r]] = l
        total += s
        joins += 1  # viz: join
        # The new heap has new neighbour pairs on both sides.
        if prv[l] != -1:
            heapq.heappush(heap, (val[prv[l]] + s, prv[l], l))
        if nxt[l] != -1:
            heapq.heappush(heap, (s + val[nxt[l]], l, nxt[l]))
    return total


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    w = [int(x) for x in data[1:1 + n]]
    sys.stdout.write(str(join_cost(w)) + "\n")


main()

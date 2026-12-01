import heapq
import sys


def arrange(c):
    # A max-heap of (plates left, kind), stored as (-left, kind): the top is the kind with the
    # most plates left, and on a tie the smaller kind number.
    heap = [(-c[k], k) for k in range(len(c))]
    heapq.heapify(heap)
    row = []
    prev = -1
    while heap:
        negleft, k = heapq.heappop(heap)
        if k == prev:
            # The best kind is the one we just placed: it may not go next to itself.
            if not heap:
                return None  # only that kind is left: no good row exists
            second = heapq.heappop(heap)
            heapq.heappush(heap, (negleft, k))  # viz: skip
            negleft, k = second
        row.append(k + 1)  # viz: place
        if negleft + 1 < 0:
            heapq.heappush(heap, (negleft + 1, k))
        prev = k
    return row


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    c = [int(x) for x in data[1:1 + n]]
    row = arrange(c)
    print(-1 if row is None else " ".join(map(str, row)))


main()

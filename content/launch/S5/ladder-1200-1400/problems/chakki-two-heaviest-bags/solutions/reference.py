import heapq
import sys


def mill_bags(w):
    # heapq is a min-heap, so we store -weight: the smallest stored value is the heaviest bag.
    heap = [-x for x in w]
    heapq.heapify(heap)
    rounds = 0
    while len(heap) >= 2:
        x = -heapq.heappop(heap)  # the heaviest bag
        y = -heapq.heappop(heap)  # the second heaviest, y <= x
        rounds += 1  # viz: pick
        if x == y:
            continue  # viz: equal
        heapq.heappush(heap, -(x - y))  # viz: back
    last = -heap[0] if heap else 0
    return rounds, last


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    w = [int(x) for x in data[1:1 + n]]
    rounds, last = mill_bags(w)
    sys.stdout.write(f"{rounds} {last}\n")


main()

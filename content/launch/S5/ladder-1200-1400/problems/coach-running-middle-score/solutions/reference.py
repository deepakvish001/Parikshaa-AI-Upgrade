import heapq
import sys


def middle_sum(scores):
    # low: the smaller half as a max-heap (stored as negatives), with len(low) == len(high)
    # or len(high) + 1 after every step, so -low[0] is the lower middle score.
    # high: the bigger half as a min-heap.
    low, high = [], []
    total = 0
    for x in scores:
        if not low or x <= -low[0]:
            heapq.heappush(low, -x)
        else:
            heapq.heappush(high, x)
        # Rebalance so that low has the same size as high, or one more.
        if len(low) > len(high) + 1:
            heapq.heappush(high, -heapq.heappop(low))  # viz: move
        elif len(high) > len(low):
            heapq.heappush(low, -heapq.heappop(high))  # viz: move
        mid = -low[0]
        total += mid  # viz: middle
    return total


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    scores = [int(x) for x in data[1:1 + n]]
    sys.stdout.write(str(middle_sum(scores)) + "\n")


main()

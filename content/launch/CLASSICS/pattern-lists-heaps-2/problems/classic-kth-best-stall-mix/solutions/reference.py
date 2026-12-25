import sys
import heapq


def kth_largest_sum(profit, k):
    # Return the k-th largest value over all mixes, the empty one included.
    best = sum(x for x in profit if x > 0)
    cost = sorted(abs(x) for x in profit)
    loss = 0
    waiting = [(cost[0], 0)]
    for pick in range(2, k + 1):
        loss, i = heapq.heappop(waiting)  # viz: take
        if i + 1 < len(cost):
            heapq.heappush(waiting, (loss + cost[i + 1], i + 1))  # viz: grow
            heapq.heappush(waiting, (loss + cost[i + 1] - cost[i], i + 1))
    return best - loss


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, k = data[0], data[1]
    print(kth_largest_sum(data[2:], k))


main()

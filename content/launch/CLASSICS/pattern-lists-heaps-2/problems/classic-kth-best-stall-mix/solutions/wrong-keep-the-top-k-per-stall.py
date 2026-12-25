import sys
import heapq


def kth_largest_sum(profit, k):
    # Return the k-th largest value over all mixes, the empty one included.
    top = [0]
    for x in profit:
        top = sorted(top + [s + x for s in top], reverse=True)[:k]
    return top[k - 1]
    best = 0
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

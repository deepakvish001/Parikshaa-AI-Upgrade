import sys
import heapq


def least_loss(count, price):
    # count[i] pieces worth price[i] each. Return the smallest total value that must be taken out.
    n = len(count)
    order = sorted(range(n), key=lambda i: -count[i])
    heap = []
    lost = 0
    at = 0
    level = count[order[0]]
    while level > 0 and (at < n or heap):
        if not heap:
            level = min(level, count[order[at]])
        while at < n and count[order[at]] >= level:
            heapq.heappush(heap, (-price[order[at]], count[order[at]]))  # viz: push
            at += 1
        cost, have = heapq.heappop(heap)
        lost += -cost * (have - level)  # viz: pop
        level -= 1
    for cost, have in heap:
        lost += -cost * have  # viz: empty
    for i in order[at:]:
        lost += price[i] * count[i]
    return lost


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n = data[0]
    print(least_loss(data[1:n + 1], data[n + 1:]))


main()

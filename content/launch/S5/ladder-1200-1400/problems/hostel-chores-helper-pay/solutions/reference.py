import heapq
import sys


def best_pay(r, p, s):
    # Helpers from the weakest up. Before a helper chooses, every chore he is strong enough for
    # goes into a max-heap of pay; he takes the best-paying one. Stronger helpers can still do
    # every chore left in the heap, so nothing is lost by waiting.
    chores = sorted(zip(r, p))
    helpers = sorted(s)
    heap = []  # pays, negated: heapq is a min-heap
    total = 0
    i = 0
    for strength in helpers:
        while i < len(chores) and chores[i][0] <= strength:
            need, pay = chores[i]
            heapq.heappush(heap, -pay)  # viz: push
            i += 1
        if heap:
            got = -heapq.heappop(heap)
            total += got  # viz: take
    return total


def main():
    data = sys.stdin.buffer.read().split()
    n, m = int(data[0]), int(data[1])
    r = [int(x) for x in data[2:2 + n]]
    p = [int(x) for x in data[2 + n:2 + 2 * n]]
    s = [int(x) for x in data[2 + 2 * n:2 + 2 * n + m]]
    print(best_pay(r, p, s))


main()

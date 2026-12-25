import sys


def call_order(k, u):
    # u[i] is the urgency of patient i + 1. Return the patient numbers in call order.
    n = len(u)
    heap = [(-u[i], i) for i in range(n)]
    heapq.heapify(heap)
    called = [False] * n
    order = []
    first = 0
    for t in range(n):
        while called[first]:
            first += 1
        if t - first >= k:
            who = first  # viz: forced
        else:
            while called[heap[0][1]]:
                heapq.heappop(heap)
            who = heapq.heappop(heap)[1]  # viz: urgent
        called[who] = True
        order.append(who + 1)
    return order


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, k = data[0], data[1]
    print(*call_order(k, data[2:2 + n]))


import heapq

main()

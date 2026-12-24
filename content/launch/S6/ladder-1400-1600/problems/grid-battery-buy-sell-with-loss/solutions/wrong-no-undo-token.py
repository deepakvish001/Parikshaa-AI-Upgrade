import sys


def best_profit(f, price):
    heap = []
    profit = 0
    for p in price:
        if heap and heap[0] < p - f:
            profit += p - f - heapq.heappop(heap)  # viz: sell
        else:
            heapq.heappush(heap, p)
    return profit


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(best_profit(data[1], data[2:2 + data[0]]))


import heapq

main()

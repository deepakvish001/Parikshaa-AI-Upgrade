import sys


def most_orders(orders, m):
    # orders is a list of (s, e). Return how many of them can be made with m lenses a day.
    orders.sort()
    waiting = []
    made, i, day = 0, 0, 0
    while i < len(orders) or waiting:
        if not waiting:
            day = orders[i][0]
        while i < len(orders) and orders[i][0] <= day:
            heapq.heappush(waiting, (orders[i][0], i, orders[i][1]))
            i += 1
        free = m
        while waiting and free:
            last = heapq.heappop(waiting)[2]
            if last >= day:
                made += 1  # viz: make
                free -= 1
        day += 1
    return made


def main():
    data = list(map(int, sys.stdin.read().split()))
    orders = list(zip(data[2::2], data[3::2]))
    print(most_orders(orders, data[1]))


import heapq

main()

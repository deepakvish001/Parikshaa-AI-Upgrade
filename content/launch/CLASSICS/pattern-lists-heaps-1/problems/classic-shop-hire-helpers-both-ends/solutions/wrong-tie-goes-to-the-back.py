import sys


def hire_cost(cost, k, c):
    # Hire k people, each time the cheapest among the first c and the last c left. Return the total.
    front, back = [], []
    left, right = 0, len(cost) - 1
    total = 0
    for _ in range(k):
        while len(front) < c and left <= right:
            heapq.heappush(front, (cost[left], left))
            left += 1
        while len(back) < c and left <= right:
            heapq.heappush(back, (cost[right], right))
            right -= 1
        if front and (not back or front[0][0] < back[0][0]):
            price, place = heapq.heappop(front)
            total += price  # viz: front
        else:
            price, place = heapq.heappop(back)
            total += price  # viz: back
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k, c = data[:3]
    print(hire_cost(data[3:], k, c))


import heapq

main()

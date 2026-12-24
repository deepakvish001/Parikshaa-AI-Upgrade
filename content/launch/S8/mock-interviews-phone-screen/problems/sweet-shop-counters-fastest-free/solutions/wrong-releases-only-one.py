import sys


def billing_day(c, speed, arrive, items):
    # speed[j] is for counter j (from 0 here). Return (last finish, busiest counter from 1).
    free = [(speed[j], j) for j in range(c)]
    heapq.heapify(free)
    busy = []
    served = [0] * c
    now, last = 0, 0
    for at, count in zip(arrive, items):
        now = max(now, at)
        if not free:
            now = max(now, busy[0][0])
        if busy and busy[0][0] <= now and (not free):
            _, j = heapq.heappop(busy)
            heapq.heappush(free, (speed[j], j))
        _, j = heapq.heappop(free)
        end = now + count * speed[j]
        heapq.heappush(busy, (end, j))  # viz: serve
        served[j] += 1
        last = max(last, end)
    return last, served.index(max(served)) + 1


def main():
    data = sys.stdin.read().split()
    c, n = int(data[0]), int(data[1])
    speed = [int(x) for x in data[2:c + 2]]
    arrive = [int(data[c + 2 + 2 * i]) for i in range(n)]
    items = [int(data[c + 3 + 2 * i]) for i in range(n)]
    print(*billing_day(c, speed, arrive, items))


import heapq

main()

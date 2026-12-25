import sys


def cheapest_rush(n, t, d, r, c):
    heap = []
    now = 0
    money = 0
    for i in sorted(range(n), key=lambda j: d[j]):
        now += t[i]
        heapq.heappush(heap, (c[i], r[i]))  # viz: push
        while now > d[i]:
            if not heap:
                return -1
            price, can = heapq.heappop(heap)
            cut = min(can, now - d[i])
            now -= cut
            money += cut * price  # viz: cut
            if can > cut:
                heapq.heappush(heap, (price, can - cut))
    return money


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    body = data[1:4 * n + 1]
    print(cheapest_rush(n, body[0::4], body[1::4], body[2::4], body[3::4]))


import heapq

main()

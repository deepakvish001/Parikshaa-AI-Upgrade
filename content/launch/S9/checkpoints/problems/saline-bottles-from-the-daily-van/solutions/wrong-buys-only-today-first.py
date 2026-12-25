import sys
import heapq


def cheapest_supply(n, need, stock, price):
    # need[i], stock[i], price[i] describe day i. Return the smallest cost, or -1.
    offers = []
    total = 0
    for i in range(n):
        used = min(need[i], stock[i])
        total += used * price[i]
        want = need[i] - used
        heapq.heappush(offers, [price[i], stock[i] - used])
        while want > 0 and offers:
            take = min(want, offers[0][1])
            total += take * offers[0][0]
            want -= take
            offers[0][1] -= take
            if offers[0][1] == 0:
                heapq.heappop(offers)
        if want > 0:  # viz: day
            return -1
    return total


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    need = [int(x) for x in data[1::3]]
    stock = [int(x) for x in data[2::3]]
    price = [int(x) for x in data[3::3]]
    print(cheapest_supply(n, need, stock, price))


main()

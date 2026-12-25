import sys
import heapq


def cheapest_supply(n, need, stock, price):
    # need[i], stock[i], price[i] describe day i. Return the smallest cost, or -1.
    offers = []
    total = 0
    for i in range(n):
        offers.append([price[i], stock[i]])
        want = need[i]
        while want > 0:
            best = None
            for van in offers:
                if van[1] > 0 and (best is None or van[0] < best[0]):
                    best = van
            if best is None:
                break
            take = min(want, best[1])
            total += take * best[0]
            want -= take
            best[1] -= take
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

import sys


def unmatched_kilos(kind, price, kilos):
    # kind[i] is "B" or "S". Return the total kilos still waiting at the end.
    buy, sell = [], []
    total = 0
    for side, cost, left in zip(kind, price, kilos):
        sign = 1 if side == "B" else -1
        own, other = (buy, sell) if side == "B" else (sell, buy)
        while left and other and other[0][0] <= sign * cost:
            key, have = other[0]
            traded = min(left, have)
            left -= traded
            total -= traded
            if have == traded:
                heapq.heappop(other)
            else:
                heapq.heapreplace(other, (key, have - traded))
            break
        total += left  # viz: order
        if left:
            heapq.heappush(own, (-sign * cost, left))
    return total


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    kind = data[1:1 + 3 * n:3]
    price = [int(x) for x in data[2:2 + 3 * n:3]]
    kilos = [int(x) for x in data[3:3 + 3 * n:3]]
    print(unmatched_kilos(kind, price, kilos))


import heapq

main()

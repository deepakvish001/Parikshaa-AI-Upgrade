import heapq
import sys


def turned_away(orders, k):
    # orders: list of (l, r) in register order; an order needs one oven during [l, r).
    # Orders are handled by start time; equal starts keep the register order (Python's sort is stable).
    orders = sorted(orders, key=lambda o: o[0])
    busy = []  # min-heap of the end times of the ovens that are busy
    away = 0
    for l, r in orders:
        while busy and busy[0] <= l:
            heapq.heappop(busy)  # this oven finished at or before minute l: it is free again
        if len(busy) < k:
            heapq.heappush(busy, r)  # viz: bake
        else:
            away += 1  # viz: away
    return away


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n, k = int(data[pos]), int(data[pos + 1])
        pos += 2
        orders = []
        for _ in range(n):
            orders.append((int(data[pos]), int(data[pos + 1])))
            pos += 2
        out.append(str(turned_away(orders, k)))
    sys.stdout.write("\n".join(out) + "\n")


main()

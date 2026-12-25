import sys
import heapq


def cheapest_moves(n, stock, low, high, right, left):
    # Return the smallest total cost, or -1.
    everything = sum(stock)
    if not sum(low) <= everything <= sum(high):
        return -1
    push, pop, replace = heapq.heappush, heapq.heappop, heapq.heapreplace
    # A piece is place * 16 + weight; weight 15 never runs out (the start is the point 0).
    # Places in the left heap are negated, so both heaps are min-heaps and mirror each other.
    lheap, rheap = [15], [15]
    loff = roff = 0
    floor = 0

    def tilt(near, noff, far, foff, at, weight):
        # add weight * max(0, at - x); return how much the minimum rises
        rise = moved = 0
        while weight:
            place, amount = (near[0] >> 4) + noff, near[0] & 15
            if place >= at:
                break
            part = min(weight, amount)
            rise += part * (at - place)
            push(far, (-place - foff) * 16 + part)
            if amount != 15:
                if part == amount:
                    pop(near)
                else:
                    replace(near, near[0] - part)
            weight -= part
            moved += part
        if weight:
            push(far, (-at - foff) * 16 + weight)
        if moved:
            push(near, (at - noff) * 16 + moved)
        return rise

    now = 0
    for i in range(n - 1):
        lheap = [piece - low[i] * 16 for piece in lheap]
        rheap = [piece + high[i] * 16 for piece in rheap]
        now += stock[i]
        floor += tilt(rheap, roff, lheap, loff, now, right[i])
        floor += tilt(lheap, loff, rheap, roff, -now, left[i])  # viz: road
    loff -= low[n - 1]
    roff += high[n - 1]
    for heap, off, at in ((rheap, roff, everything), (lheap, loff, -everything)):
        for piece in heap:
            floor += max(0, at - (piece >> 4) - off) * (piece & 15)
    return floor


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n = data[0]
    stock, low, high = data[1:n + 1], data[n + 1:2 * n + 1], data[2 * n + 1:3 * n + 1]
    print(cheapest_moves(n, stock, low, high, data[3 * n + 1:4 * n], data[4 * n:5 * n - 1]))


main()

import sys


def min_ink_cost(n, k, a, w):
    # w[0] is colour 1. Return the smallest total cost.
    drums = []
    total = 0
    for colour in a:
        if colour not in drums:
            total += w[colour - 1]
            if len(drums) == 2:
                drums.remove(min(drums, key=lambda c: w[c - 1]))
            drums.append(colour)
    return total
    inf = 10 ** 30
    stored = [inf] * (k + 1)
    stored[0] = 0
    offset = 0
    cheapest = 0
    last = 0
    for colour in a:
        if colour == last:
            continue
        price = w[colour - 1]
        keep = stored[colour] + offset
        offset += price
        stored[colour] = inf
        value = min(keep, cheapest + price)  # viz: move
        stored[last] = value - offset
        cheapest = value
        last = colour
    return cheapest


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, k = data[0], data[1]
    print(min_ink_cost(n, k, data[2:2 + n], data[2 + n:]))


main()

import sys


def min_ink_cost(n, k, a, w):
    # w[0] is colour 1. Return the smallest total cost.
    following = [n] * n
    seen = {}
    for i in range(n - 1, -1, -1):
        following[i] = seen.get(a[i], n)
        seen[a[i]] = i
    drums = {}
    total = 0
    for i, colour in enumerate(a):
        if colour not in drums:
            total += w[colour - 1]
            if len(drums) == 2:
                del drums[max(drums, key=drums.get)]
        drums[colour] = following[i]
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

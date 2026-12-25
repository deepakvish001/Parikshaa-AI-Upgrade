import sys


def track_cost(n, x, y):
    # x[i], y[i] is the point of village i. Return the smallest total cost.
    best = [0] + [10**9] * (n - 1)
    outside = list(range(n))
    total = 0
    while outside:
        near = min(outside, key=best.__getitem__)
        total += best[near]  # viz: add
        outside.remove(near)
        px, py = x[near], y[near]
        for i in outside:
            dx = x[i] - px
            dy = y[i] - py
            if dx < 0:
                dx = -dx
            if dy < 0:
                dy = -dy
            d = dx if dx > dy else dy
            if d < best[i]:
                best[i] = d
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    print(track_cost(n, data[1::2][:n], data[2::2][:n]))


main()

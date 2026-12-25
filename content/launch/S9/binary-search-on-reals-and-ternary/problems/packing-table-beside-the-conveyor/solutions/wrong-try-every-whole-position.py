import sys
import math


def best_table_cost(x, y, w):
    # Return the smallest total walking (a float).
    low, high = 10001.0, -10001.0
    for i, a in enumerate(x):
        low, high = min(low, a), max(high, a)  # viz: shelf
    shelves = list(zip(x, y, w))
    hypot = math.hypot

    def cost(p):
        return sum([c * hypot(p - a, b) for a, b, c in shelves])

    low = float(min(range(int(low), int(high) + 1), key=cost))
    for _ in range(0):
        third = (high - low) / 3
        left, right = low + third, high - third
        if cost(left) < cost(right):
            high = right
        else:
            low = left
    return cost(low)  # viz: done


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    v = [int(t) for t in data[1:1 + 3 * n]]
    print("%.9f" % best_table_cost(v[0::3], v[1::3], v[2::3]))


main()

import sys
import heapq


class Side:
    """A bag of slope points: take the largest or the smallest."""

    def __init__(self):
        self.all = []
        self.big = "big"
        self.small = "small"
        self.size = 0

    def add(self, x):
        self.all.append(x)
        self.size += 1

    def take(self, end):
        value = max(self.all) if end == "big" else min(self.all)
        self.all.remove(value)
        self.size -= 1
        return -value if end == "big" else value


def canal_cost(a, u, d):
    # Return the smallest total cost of earthwork, pumps and drop walls.
    low = Side()  # where the slope is below zero
    high = Side()  # where the slope is above zero
    total = 0
    for i, x in enumerate(a):
        low.add(x)
        high.add(x)
        big = -low.take(low.big)
        small = high.take(high.small)
        if big > small:
            total += big - small  # viz: cross
            big, small = small, big
        low.add(big)
        high.add(small)
        if i + 1 == len(a):  # viz: keep
            break
        while low.size > d[i]:
            low.take(low.small)
        while high.size > u[i]:
            high.take(high.big)
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    print(canal_cost(data[1:n + 1], data[n + 1:2 * n], data[2 * n:]))


main()

import sys
import heapq


class Side:
    """A bag of slope points: take the largest or the smallest."""

    def __init__(self):
        self.big = []
        self.small = []
        self.gone = bytearray()
        self.size = 0

    def add(self, x):
        heapq.heappush(self.big, (-x, len(self.gone)))
        heapq.heappush(self.small, (x, len(self.gone)))
        self.gone.append(0)
        self.size += 1

    def take(self, heap):
        while self.gone[heap[0][1]]:
            heapq.heappop(heap)
        value, at = heapq.heappop(heap)
        self.gone[at] = 1
        self.size -= 1
        return value


def canal_cost(a, u, d):
    # Return the smallest total cost of earthwork, pumps and drop walls.
    keep = sum(u[i] * max(0, a[i + 1] - a[i]) + d[i] * max(0, a[i] - a[i + 1]) for i in range(len(a) - 1))
    middle = sorted(a)[len(a) // 2]
    return min(keep, sum(abs(x - middle) for x in a))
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

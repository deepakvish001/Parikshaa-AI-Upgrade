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
    # TODO: your code here
    return 0


def main():
    # read the input, solve, print
    pass


main()

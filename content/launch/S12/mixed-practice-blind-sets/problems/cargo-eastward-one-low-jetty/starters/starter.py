from bisect import bisect_left


NONE = 10 ** 18


class Lines:
    def __init__(self, points):
        self.points = points
        self.slope = [0] * (4 * len(points))
        self.base = [NONE] * (4 * len(points))

    def add(self, slope, base):
        points, ms, mb = self.points, self.slope, self.base
        node, left, right = 1, 0, len(points) - 1
        while True:
            if mb[node] == NONE:
                ms[node], mb[node] = slope, base
                return
            mid = (left + right) >> 1
            x = points[mid]
            if slope * x + base < ms[node] * x + mb[node]:
                slope, ms[node] = ms[node], slope
                base, mb[node] = mb[node], base
            if left == right:
                return
            x = points[left]
            if slope * x + base < ms[node] * x + mb[node]:
                node, right = 2 * node, mid
            else:
                node, left = 2 * node + 1, mid + 1

    def lowest(self, x):
        points, ms, mb = self.points, self.slope, self.base
        where = bisect_left(points, x)
        node, left, right = 1, 0, len(points) - 1
        best = NONE
        while True:
            if mb[node] == NONE:
                return best
            value = ms[node] * x + mb[node]
            if value < best:
                best = value
            if left == right:
                return best
            mid = (left + right) >> 1
            if where <= mid:
                node, right = 2 * node, mid
            else:
                node, left = 2 * node + 1, mid + 1


def cheapest_cargo(n, x, h, r, f):
    # all arrays are 0-indexed, island 1 first. Return the smallest total cost.
    # TODO: your code here
    return 0


def main():
    # read the input, solve, print
    pass


main()

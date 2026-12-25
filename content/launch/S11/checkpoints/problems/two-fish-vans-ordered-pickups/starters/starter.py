from bisect import bisect_left

INF = 10**18


class Side:
    """Costs by the place of the idle van, whose rate is w."""

    def __init__(self, places, w):
        self.places = places
        self.w = w
        self.size = len(places)
        self.left = [INF] * (self.size + 1)
        self.right = [INF] * (self.size + 1)
        self.extra = 0
        self.best = INF

    def put(self, i, value):
        stored = value - self.extra
        if stored < self.best:
            self.best = stored
        for tree, at, key in ((self.left, i + 1, stored - self.w * self.places[i]), (self.right, self.size - i, stored + self.w * self.places[i])):
            while at <= self.size:
                if key < tree[at]:
                    tree[at] = key
                at += at & -at

    def reach(self, i):
        here = self.w * self.places[i]
        low = high = INF
        tree = self.left
        at = i + 1
        while at:
            if tree[at] < low:
                low = tree[at]
            at &= at - 1
        tree = self.right
        at = self.size - i
        while at:
            if tree[at] < high:
                high = tree[at]
            at &= at - 1
        return self.extra + min(low + here, high - here)


def cheapest_fuel(sa, sb, p, q, x):
    # TODO: your code here
    return 0


def main():
    # read the input, solve, print
    pass


main()

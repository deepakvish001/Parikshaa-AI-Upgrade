import sys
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
    places = sorted(set(x) | {sa, sb})
    index = {v: i for i, v in enumerate(places)}
    a_last = Side(places, q)
    b_last = Side(places, p)
    a_last.put(index[sb], p * abs(x[0] - sa))
    b_last.put(index[sa], q * abs(x[0] - sb))
    prev = x[0]
    for now in x[1:]:
        at = index[now]
        to_b = a_last.reach(at)
        to_a = b_last.reach(at)
        a_last.extra += p * abs(now - prev)
        b_last.extra += q * abs(now - prev)
        b_last.put(index[prev], to_b)
        a_last.put(index[prev], to_a)
        prev = now  # viz: serve
    return min(a_last.best + a_last.extra, b_last.best + b_last.extra)


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, sa, sb, p, q = data[:5]
    print(cheapest_fuel(sa, sb, p, q, data[5:5 + n]))


main()

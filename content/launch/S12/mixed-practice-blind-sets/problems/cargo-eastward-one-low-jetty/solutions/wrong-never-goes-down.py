import sys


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
    heights = sorted(set(h))
    m = len(heights)
    rank = [bisect_left(heights, value) + 1 for value in h]
    asked = [[] for _ in range(m + 1)]
    for i in range(1, n):
        at = rank[i]
        while at:
            asked[at].append(x[i])
            at &= at - 1
    clean_tree = [Lines(points) if points else None for points in asked]
    used_tree = [Lines(points) if points else None for points in asked]
    anywhere = Lines(x[1:])
    clean, used = 0, NONE
    for i in range(n):
        if i:
            clean = used = NONE
            at = rank[i]
            while at:
                value = clean_tree[at].lowest(x[i])
                if value < clean:
                    clean = value
                value = used_tree[at].lowest(x[i])
                if value < used:
                    used = value
                at &= at - 1
            used = (used if used < NONE else anywhere.lowest(x[i])) + f[i]  # viz: used
            clean = clean + f[i] if clean < NONE else NONE  # viz: clean
        if i == n - 1:
            break
        at = rank[i]
        while at <= m:
            if asked[at]:
                if clean < NONE:
                    clean_tree[at].add(r[i], clean - r[i] * x[i])
                if used < NONE:
                    used_tree[at].add(r[i], used - r[i] * x[i])
            at += at & -at
        if clean < NONE:
            anywhere.add(r[i], clean - r[i] * x[i])
    return min(clean, used)


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    n = data[0]
    x, h, r, f = (data[1 + k * n:1 + (k + 1) * n] for k in range(4))
    print(cheapest_cargo(n, x, h, r, f))


from bisect import bisect_left

main()

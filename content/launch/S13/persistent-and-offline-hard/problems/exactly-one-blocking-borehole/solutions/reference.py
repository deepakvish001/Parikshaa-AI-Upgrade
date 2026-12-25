import sys
from bisect import bisect_left


def count_pairs(d):
    # d[i] is the depth of the i-th borehole from the west. Return the number of pairs.
    total = 0

    def solve(lo, hi, line):
        # line: the places lo..hi-1 from the shallowest to the deepest
        nonlocal total
        if hi - lo < 3:
            return
        mid = (lo + hi) // 2
        west = [i for i in line if i < mid]
        east = [i for i in line if i >= mid]
        solve(lo, mid, west)
        solve(mid, hi, east)
        # places and depths of the west boreholes with 0 and with 1 west blocker so far
        free, free_d, once, once_d = [], [], [], []
        # the east ones that the next east borehole may see with 0 and with 1 borehole between
        near, near_d, next_, next_d = [], [], [], []
        for i in line:
            depth = d[i]
            if i < mid:
                while once and once[-1] < i:
                    once.pop()
                    once_d.pop()
                cut = len(free)
                while cut and free[cut - 1] < i:
                    cut -= 1
                once += free[cut:]
                once_d += free_d[cut:]
                free[cut:] = [i]
                free_d[cut:] = [depth]
            else:
                while next_ and next_[-1] > i:
                    next_.pop()
                    next_d.pop()
                cut = len(near)
                while cut and near[cut - 1] > i:
                    cut -= 1
                first = near_d[cut - 1] if cut else 0
                second = near_d[cut - 2] if cut > 1 else 0
                if next_d and next_d[-1] > second:
                    second = next_d[-1]
                one_east = bisect_left(free_d, first) - bisect_left(free_d, second)
                one_west = len(once_d) - bisect_left(once_d, first)
                total += one_east + one_west  # viz: pair
                next_ += near[cut:]
                next_d += near_d[cut:]
                near[cut:] = [i]
                near_d[cut:] = [depth]

    n = len(d)
    solve(0, n, sorted(range(n), key=d.__getitem__))
    return total


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    print(count_pairs(data[1:]))


main()

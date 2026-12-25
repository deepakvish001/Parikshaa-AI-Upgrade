import sys
from bisect import bisect_left, insort
from math import isqrt


def widest_gap(xs, ys, k):
    # Return the largest possible squared distance.
    order = sorted(range(len(xs)), key=lambda i: (xs[i], ys[i]))
    removed = [False] * len(xs)

    def closest():
        best, pair = 1 << 62, None
        reach = 1 << 31
        box = []
        left = 0
        alive = [i for i in order if not removed[i]]
        for i in alive:
            x, y = xs[i], ys[i]
            while left < len(alive):
                j = alive[left]
                if j == i or (x - xs[j]) * (x - xs[j]) < best:
                    break
                del box[bisect_left(box, (ys[j], j))]
                left += 1
            at = bisect_left(box, (y - reach,))
            while at < len(box) and box[at][0] <= y + reach:
                j = box[at][1]
                d = (x - xs[j]) * (x - xs[j]) + (y - ys[j]) * (y - ys[j])
                if d < best:
                    best, pair = d, (i, j)
                    reach = isqrt(d)
                at += 1
            if best == 0:
                break
            insort(box, (y, i))
        return best, pair

    def solve(left_to_pull):
        best, pair = closest()  # viz: run
        if left_to_pull:
            for post in pair[:1]:
                removed[post] = True
                best = max(best, solve(left_to_pull - 1))
                removed[post] = False
        return best

    return solve(k)


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    print(widest_gap(data[2::2], data[3::2], data[1]))


main()

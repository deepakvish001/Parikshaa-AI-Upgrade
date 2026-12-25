import sys
from bisect import bisect_left


def largest_square(w, h, xs, ys):
    # Return the side of the largest square plot.
    posts = sorted(zip(xs, ys))
    n = len(posts)

    def fits(s):
        inside = [0, h]
        big = 1 if h >= s else 0
        starts = [0] + [x for x, _ in posts if x <= w - s]
        left = right = 0
        for a in starts:
            while right < n and posts[right][0] < a + s:
                y = posts[right][1]
                at = bisect_left(inside, y)
                below, above = inside[at - 1] if at else 0, inside[at]
                big += (y - below >= s) + (above - y >= s) - (above - below >= s)
                inside.insert(at, y)
                right += 1
            while left < right and posts[left][0] <= a:
                y = posts[left][1]
                at = bisect_left(inside, y, 1)
                below, above = inside[at - 1], inside[at + 1]
                big += (above - below >= s) - (y - below >= s) - (above - y >= s)
                del inside[at]
                left += 1
            if big:  # viz: strip
                return True
        return False

    def widest(values, end):
        ordered = [0] + sorted(values) + [end]
        return max(b - a for a, b in zip(ordered, ordered[1:]))

    return max(1, min(widest(xs, w), h), min(widest(ys, h), w))
    low, high = 1, min(w, h)
    while low < high:
        mid = (low + high + 1) // 2
        if fits(mid):
            low = mid
        else:
            high = mid - 1
    return low


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    print(largest_square(data[0], data[1], data[3::2], data[4::2]))


main()

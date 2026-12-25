import sys


def smallest_gap(posts, rocks, k):
    # posts is increasing; rocks holds (x, y) from left to right. Return the smallest widest gap.
    def enough(d):
        used, j = 0, 0
        cur = posts[0]
        for goal in posts[1:]:
            while goal - cur > d:
                pos = cur + d
                while j < len(rocks) and rocks[j][1] <= pos:
                    j += 1
                if j < len(rocks) and rocks[j][0] < pos:
                    pos = rocks[j][0]
                if pos <= cur:
                    return False
                cur = pos
                used += 1  # viz: post
                if used > k:
                    return False
            cur = goal
        return True

    d = 1
    while not enough(d):
        d += 1
    return d


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, z, k = data[0], data[1], data[2]
    posts = data[3:3 + n]
    rocks = [(data[3 + n + 2 * i], data[4 + n + 2 * i]) for i in range(z)]
    print(smallest_gap(posts, rocks, k))


main()

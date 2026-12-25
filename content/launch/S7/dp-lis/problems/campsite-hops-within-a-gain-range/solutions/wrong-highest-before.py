import sys
from bisect import bisect_left, bisect_right, insort


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, lo, hi, h = data[0], data[1], data[2], data[3:]
    seen = []
    length = {}
    best = 0
    for x in h:
        k = bisect_right(seen, x - lo)
        here = 1
        if k and seen[k - 1] >= x - hi:
            here = length[seen[k - 1]] + 1
        if x not in length:
            insort(seen, x)
            length[x] = here
        else:
            length[x] = max(length[x], here)
        best = max(best, here)
    print(best)


main()

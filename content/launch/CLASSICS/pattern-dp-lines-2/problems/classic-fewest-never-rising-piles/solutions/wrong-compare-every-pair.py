import sys
from bisect import bisect_left


def min_piles(h):
    run = []
    for i, x in enumerate(h):
        best = 0
        for j in range(i):
            if h[j] < x and run[j] > best:
                best = run[j]
        run.append(best + 1)
    return max(run)


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    print(min_piles(data[1:]))


main()

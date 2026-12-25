import sys


def narrowest_gap(a):
    b = sorted(a)
    n = len(b)
    if n <= 4:
        return 0
    best = b[n - 1] - b[0]
    for low in range(4):
        gap = b[n - 4 + low] - b[low]  # viz: try
        best = min(best, gap)
    return best


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    print(narrowest_gap(data[1:]))


main()

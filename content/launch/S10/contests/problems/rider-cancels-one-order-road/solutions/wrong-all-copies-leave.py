import sys


def shortest_ride(x):
    if len(x) == 1:
        return 0
    x = list(set(x))
    if len(x) == 1:
        return 0
    lo1 = lo2 = 10**10
    hi1 = hi2 = -10**10
    for v in x:
        lo1, lo2 = sorted((lo1, lo2, v))[:2]  # viz: see
        hi2, hi1 = sorted((hi1, hi2, v))[1:]

    def ride(low, high):
        left, right = max(0, -low), max(0, high)
        return left + right + min(left, right)

    return min(ride(lo2, hi1), ride(lo1, hi2))


def main():
    data = sys.stdin.read().split()
    x = [int(v) for v in data[1:]]
    print(shortest_ride(x))


main()

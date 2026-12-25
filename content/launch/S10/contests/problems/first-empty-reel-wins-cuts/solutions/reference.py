import sys


def winning_cuts(n, k, a):
    short = sum(1 for x in a if x <= k)
    if short:
        return short
    total = 0
    for x in a:
        total ^= x % (k + 1)
    good = 0
    if total:
        for i, x in enumerate(a):
            value = x % (k + 1)
            target = value ^ total
            if target < value or (target <= k and x - k - 1 > k):
                good += 1  # viz: reel
    return good


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:]]
    print(winning_cuts(n, k, a))


main()

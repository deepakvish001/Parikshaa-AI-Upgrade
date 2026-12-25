import sys


def count_cuts(runs):
    # runs has one number per over. Return the number of good ways.
    n = len(runs)
    p = [0] * (n + 1)
    for k in range(n):
        p[k + 1] = p[k] + runs[k]
    total = 0
    lo = 0
    hi = 0
    for i in range(1, n - 1):
        lo = max(lo, i + 1)
        while lo < n and p[lo] < 2 * p[i]:
            lo += 1
        hi = max(hi, lo)
        while hi < n and 2 * p[hi] <= p[n] + p[i]:
            hi += 1
        total += hi - lo  # viz: add
    return total


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    print(count_cuts([int(x) for x in data[1:n + 1]]))


main()

import sys


def splits_needed(a, x):
    # A box of s pieces needs ceil(s / x) boxes of at most x, so (s - 1) // x splits.
    # Python ints never overflow, so no cap is needed.
    return sum((s - 1) // x for s in a)


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    # Decision: can every box be at most x pieces with at most k splits?
    # A bigger x never needs more splits, so the answer is the FIRST x that works ("first true").
    lo, hi = 1, max(a)   # a box has at least 1 piece; with x = max(a) no split is needed
    ans = hi
    while lo <= hi:
        mid = lo + (hi - lo) // 2
        need = splits_needed(a, mid)   # viz: probe
        if need <= k:
            ans = mid
            hi = mid - 1
        else:
            lo = mid + 1
    print(ans)


main()

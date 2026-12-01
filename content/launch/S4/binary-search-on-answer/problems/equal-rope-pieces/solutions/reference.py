import sys


def pieces(L, x):
    # How many pieces of length x the coils give. Python ints never overflow, so no cap is needed.
    return sum(v // x for v in L)


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    L = [int(x) for x in data[2:2 + n]]
    # Decision: can the coils give at least k pieces of length x?
    # A longer x never gives more pieces, so the answer is the LAST x that works ("last true").
    lo, hi = 1, max(L)   # a piece of 1 cm is the shortest; no piece is longer than the longest coil
    ans = 0              # stays 0 if even 1 cm pieces are too few
    while lo <= hi:
        mid = lo + (hi - lo) // 2
        cnt = pieces(L, mid)   # viz: probe
        if cnt >= k:
            ans = mid
            lo = mid + 1
        else:
            hi = mid - 1
    print(ans)


main()

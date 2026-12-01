import sys

# Wrong: starts the search at lo = 0, "a gap of 0 is the smallest". When every gap can be cut
# down to 1, the search reaches mid = 0 and divides by 0.


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    p = [int(x) for x in data[2:2 + n]]
    gaps = [p[i + 1] - p[i] for i in range(n - 1)]
    lo, hi = 0, max(gaps)
    ans = hi
    while lo <= hi:
        mid = lo + (hi - lo) // 2
        if sum((g - 1) // mid for g in gaps) <= k:
            ans = mid
            hi = mid - 1
        else:
            lo = mid + 1
    print(ans)


main()

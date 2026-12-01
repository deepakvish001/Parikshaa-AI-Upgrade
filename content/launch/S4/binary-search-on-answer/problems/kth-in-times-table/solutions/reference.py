import sys


def cells_upto(x, r, c, k):
    # How many cells of the chart are <= x. Line i of the short side (i = 1..r) holds
    # i, 2i, 3i, ..., c*i, so min(c, x // i) of its cells are <= x. Stop once the count reaches k.
    total = 0
    for i in range(1, r + 1):
        t = x // i
        if t == 0:
            break
        total += t if t < c else c
        if total >= k:
            break
    return total


def main():
    n, m, k = map(int, sys.stdin.read().split())
    r, c = min(n, m), max(n, m)   # loop over the short side, at most 10^5 lines
    # First true: the smallest x with at least k cells <= x. That x is the k-th number.
    lo, hi = 1, n * m
    ans = hi
    while lo <= hi:
        mid = lo + (hi - lo) // 2
        cnt = cells_upto(mid, r, c, k)
        if cnt >= k:
            ans = mid  # viz: enough
            hi = mid - 1
        else:
            lo = mid + 1  # viz: too-few
    print(ans)  # viz: answer


main()

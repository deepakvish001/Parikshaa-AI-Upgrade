import sys


def pairs_within(h, x, k):
    # Two pointers on the sorted heights: for each j, i is the first pole with h[j] - h[i] <= x,
    # so the poles i..j-1 each make a pair with j whose gap is at most x. Stop once k pairs are found.
    total = 0
    i = 0
    for j in range(len(h)):
        hj = h[j]
        while hj - h[i] > x:
            i += 1
        total += j - i
        if total >= k:
            break
    return total


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    h = sorted(int(v) for v in data[2:2 + n])
    # First true: the smallest gap x with at least k pairs whose gap is <= x.
    lo, hi = 0, h[-1] - h[0]
    ans = hi
    while lo <= hi:
        mid = lo + (hi - lo) // 2
        cnt = pairs_within(h, mid, k)
        if cnt >= k:
            ans = mid  # viz: enough
            hi = mid - 1
        else:
            lo = mid + 1  # viz: too-few
    print(ans)  # viz: answer


main()

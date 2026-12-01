import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    p = [int(x) for x in data[2:2 + n]]
    gaps = [p[i + 1] - p[i] for i in range(n - 1)]

    def need(x):
        # new poles so that no gap is longer than x: a gap g needs ceil(g / x) - 1 = (g - 1) // x
        return sum((g - 1) // x for g in gaps)

    lo, hi = 1, max(gaps)   # gap 1 is the best possible; with 0 new poles the largest gap is max(gaps)
    ans = hi
    while lo <= hi:
        mid = lo + (hi - lo) // 2
        c = need(mid)
        if c <= k:
            ans = mid   # viz: yes
            hi = mid - 1
        else:
            lo = mid + 1   # viz: no
    print(ans)


main()

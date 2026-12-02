import sys
from bisect import bisect_left


def main():
    data = sys.stdin.buffer.read().split()
    n, S = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    # pre[i] = a[0] + ... + a[i - 1], the net units of the first i days
    # best[i] = max(pre[0], ..., pre[i]); it never goes down, so it can be binary searched
    pre = [0] * (n + 1)
    best = [0] * (n + 1)
    ans = 0
    for r in range(1, n + 1):
        pre[r] = pre[r - 1] + a[r - 1]
        need = pre[r] - S   # days l + 1 .. r are fine exactly when pre[l] >= need
        l = bisect_left(best, need, 0, r)   # smallest l < r with best[l] >= need, or r if none
        cand = r - l   # the longest good stretch that ends on day r
        ans = max(ans, cand)   # viz: end-at-r
        best[r] = max(best[r - 1], pre[r])
    sys.stdout.write(str(ans) + "\n")


main()

import sys
from bisect import bisect_left


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    a = sorted(int(t) for t in data[2:2 + n])
    h = (n + 1) // 2      # the median and every mark above it: a[n // 2 .. n - 1]
    up = a[n // 2:]       # the upper half, sorted
    pre = [0] * (h + 1)   # pre[c] = up[0] + ... + up[c - 1]
    for i in range(h):
        pre[i + 1] = pre[i] + up[i]
    out = []
    for t in range(q):
        k = int(data[2 + n + t])
        lo, hi = up[0], up[-1] + k // h   # the median today always works; above hi the h marks cost more than k
        ans = lo
        while lo <= hi:
            mid = lo + (hi - lo) // 2
            c = bisect_left(up, mid)   # how many marks of the upper half are below mid (first index with up[i] >= mid)
            cost = c * mid - pre[c]    # lift each of them to mid; c * mid <= h * hi stays below 1.1 * 10^18
            if cost <= k:
                ans = mid   # viz: yes
                lo = mid + 1
            else:
                hi = mid - 1   # viz: no
        out.append(str(ans))
    sys.stdout.write("\n".join(out) + "\n")


main()

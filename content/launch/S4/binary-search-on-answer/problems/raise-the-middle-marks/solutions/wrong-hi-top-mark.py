import sys
from bisect import bisect_left


def main():
    # Mistake: hi = the highest mark today, as if the median could never pass it.
    # With a big budget every mark of the upper half can go above that.
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    a = sorted(int(t) for t in data[2:2 + n])
    h = (n + 1) // 2
    up = a[n // 2:]
    pre = [0] * (h + 1)
    for i in range(h):
        pre[i + 1] = pre[i] + up[i]
    out = []
    for t in range(q):
        k = int(data[2 + n + t])
        lo, hi = up[0], up[-1]
        ans = lo
        while lo <= hi:
            mid = lo + (hi - lo) // 2
            c = bisect_left(up, mid)
            if c * mid - pre[c] <= k:
                ans = mid
                lo = mid + 1
            else:
                hi = mid - 1
        out.append(str(ans))
    print("\n".join(out))


main()

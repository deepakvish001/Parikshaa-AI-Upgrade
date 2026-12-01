import sys
from bisect import bisect_left


def main():
    data = sys.stdin.buffer.read().split()
    m, q = int(data[0]), int(data[1])
    c = sorted(int(x) for x in data[2:2 + m])
    pre = [0] * (m + 1)
    for i in range(m):
        pre[i + 1] = pre[i] + c[i]
    out = []
    for j in range(q):
        g = int(data[2 + m + j])
        # Mistake: "no torch can burn longer than the longest battery", so hi = max(c).
        # With swaps, 1 torch can use battery after battery, so T can be far above max(c).
        lo, hi, ans = 1, c[-1], 0
        while lo <= hi:
            mid = lo + (hi - lo) // 2
            k = bisect_left(c, mid)
            full = m - k
            if full >= g or pre[k] + mid * full >= g * mid:
                ans = mid
                lo = mid + 1
            else:
                hi = mid - 1
        out.append(ans)
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()

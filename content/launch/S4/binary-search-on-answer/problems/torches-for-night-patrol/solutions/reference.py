import sys
from bisect import bisect_left


def main():
    data = sys.stdin.buffer.read().split()
    m, q = int(data[0]), int(data[1])
    c = sorted(int(x) for x in data[2:2 + m])
    pre = [0] * (m + 1)   # pre[k]: total charge of the k weakest batteries
    for i in range(m):
        pre[i + 1] = pre[i] + c[i]
    out = []
    for j in range(q):
        g = int(data[2 + m + j])
        lo, hi, ans = 1, pre[m] // g, 0   # T = 0 always works; g torches burn g hours per hour
        while lo <= hi:
            mid = lo + (hi - lo) // 2
            k = bisect_left(c, mid)   # c[0..k-1] < mid: these batteries give all their charge
            full = m - k              # the others give mid hours each, never more
            ok = full >= g or pre[k] + mid * full >= g * mid   # viz: check
            if ok:
                ans = mid
                lo = mid + 1
            else:
                hi = mid - 1
        out.append(ans)   # viz: answer
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()

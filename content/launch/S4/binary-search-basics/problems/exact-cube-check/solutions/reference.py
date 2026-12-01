import sys

LIMIT = 10**6  # 10^6 cubed is 10^18, the largest |x|, so a root is never above 10^6 in size


def main():
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    out = []
    for k in range(1, q + 1):
        x = int(data[k])
        s = -x if x < 0 else x  # (-r)^3 = -(r^3): search the root of |x|, put the sign back at the end
        # The course search template on r: r^3 grows with r, so search r in [0, min(s, 10^6)]
        # for r^3 == s exactly. If the root exists, it is in this range; the bound keeps mid^3 <= 10^18.
        lo, hi = 0, min(s, LIMIT)
        ans = "NO"
        while lo <= hi:
            mid = lo + (hi - lo) // 2  # viz: probe
            cube = mid * mid * mid
            if cube == s:
                ans = str(-mid if x < 0 else mid)  # found: put the sign of x back
                break
            if cube < s:
                lo = mid + 1
            else:
                hi = mid - 1
        out.append(ans)  # viz: answer
    sys.stdout.write("\n".join(out) + "\n")


main()

import sys

LIMIT = 10**6  # 10^6 cubed is 10^18, the largest |x|, so a root is never above 10^6 in size


def main():
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    out = []
    for k in range(1, q + 1):
        x = int(data[k])
        s = -x if x < 0 else x  # (-r)^3 = -(r^3): search the root of |x|, put the sign back at the end
        # Find the first r with r * r * r >= s.
        # Invariant: every r < lo has r^3 < s, every r >= hi has r^3 >= s.
        # hi = min(s, 10^6) already has hi^3 >= s, and it keeps mid^3 at most 10^18.
        lo, hi = 0, min(s, LIMIT)
        while lo < hi:
            mid = lo + (hi - lo) // 2  # viz: probe
            if mid * mid * mid >= s:
                hi = mid
            else:
                lo = mid + 1
        r = lo
        if r * r * r == s:
            ans = str(-r if x < 0 else r)
        else:
            ans = "NO"
        out.append(ans)  # viz: answer
    sys.stdout.write("\n".join(out) + "\n")


main()

import sys


def main():
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    out = []
    for qi in range(q):
        n = int(data[1 + qi])
        # The answer k is at most n (k cubes use at least k blocks) and below 2 * 10^6 (that many
        # cubes would need far more than 10^18 blocks), so the search range is 1..min(n, 2 * 10^6).
        lo, hi = 1, min(n, 2000000)
        ans = 0  # the largest k found so far that fits
        while lo <= hi:
            mid = lo + (hi - lo) // 2
            # 1^3 + ... + mid^3 = t * t with t = 1 + ... + mid. Test t * t <= n as t <= n // t,
            # so no number above 10^18 is ever formed (t is at most about 2 * 10^12).
            t = mid * (mid + 1) // 2
            if t <= n // t:
                ans = mid  # viz: fits
                lo = mid + 1  # mid fits: remember it and look for a taller tower
            else:
                hi = mid - 1  # viz: too-big
        out.append(ans)  # viz: answer
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()

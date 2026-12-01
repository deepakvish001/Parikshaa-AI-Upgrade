import sys

LIMIT = 10**9  # 10^9 * 10^9 = 10^18, the largest x, so the answer is never above 10^9


def main():
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    out = []
    for k in range(1, q + 1):
        x = int(data[k])
        # The course template, "last true" form: the largest r in [lo, hi] with r * r <= x.
        # The answer is never above min(x, 10^9), and that bound keeps mid * mid at most 10^18.
        # r = 0 always fits, so it is a safe start for the best answer so far.
        lo, hi, r = 0, min(x, LIMIT), 0
        while lo <= hi:
            mid = lo + (hi - lo) // 2  # viz: probe
            if mid * mid <= x:
                r = mid  # mid fits; a bigger side can only be right of mid
                lo = mid + 1
            else:
                hi = mid - 1
        out.append(r)  # viz: answer
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()

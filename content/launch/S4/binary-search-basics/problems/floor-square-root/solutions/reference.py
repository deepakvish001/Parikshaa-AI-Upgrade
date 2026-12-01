import sys

LIMIT = 10**9  # 10^9 * 10^9 = 10^18, the largest x, so the answer is never above 10^9


def main():
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    out = []
    for k in range(1, q + 1):
        x = int(data[k])
        # Find the first r whose square is bigger than x; the answer is the r just before it.
        # Invariant: every r < lo has r * r <= x, every r >= hi has r * r > x.
        # hi = min(x, 10^9) + 1 is surely too big, and it keeps mid * mid at most 10^18.
        lo, hi = 0, min(x, LIMIT) + 1
        while lo < hi:
            mid = lo + (hi - lo) // 2  # viz: probe
            if mid * mid > x:
                hi = mid
            else:
                lo = mid + 1
        r = lo - 1
        out.append(r)  # viz: answer
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()

import sys

LIMIT = 10**9  # f(10^9) >= 10^18 + 10^9 > T for any a, b >= 1, so the answer is never above 10^9


def main():
    data = sys.stdin.buffer.read().split()
    a, b, q = int(data[0]), int(data[1]), int(data[2])
    out = []
    for k in range(3, 3 + q):
        T = int(data[k])
        # The course template, "first true" form: the first t in [lo, hi] with a * t * t + b * t >= T.
        # f only grows, so this is false, then true. f(T) >= T, so hi = min(T, 10^9) surely reaches T
        # and is a safe start for the best answer so far. Python integers never overflow.
        lo, hi = 0, min(T, LIMIT)
        ans = hi
        while lo <= hi:
            mid = lo + (hi - lo) // 2
            dist = a * mid * mid + b * mid  # viz: probe
            if dist >= T:
                ans = mid  # mid reaches T; an earlier second can only be left of mid
                hi = mid - 1
            else:
                lo = mid + 1
        out.append(ans)  # viz: answer
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()

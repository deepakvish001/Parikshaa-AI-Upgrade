import sys

LIMIT = 10**9  # f(10^9) >= 10^18 + 10^9 > T for any a, b >= 1, so the answer is never above 10^9


def main():
    data = sys.stdin.buffer.read().split()
    a, b, q = int(data[0]), int(data[1]), int(data[2])
    out = []
    for k in range(3, 3 + q):
        T = int(data[k])
        # Find the first t with a * t * t + b * t >= T. f only grows, so this is false, then true.
        # Invariant: every t < lo falls short of T, every t >= hi reaches T.
        # f(T) >= T, so hi = min(T, 10^9) already reaches T. Python integers never overflow.
        lo, hi = 0, min(T, LIMIT)
        while lo < hi:
            mid = lo + (hi - lo) // 2
            dist = a * mid * mid + b * mid  # viz: probe
            if dist >= T:
                hi = mid
            else:
                lo = mid + 1
        out.append(lo)  # viz: answer
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()

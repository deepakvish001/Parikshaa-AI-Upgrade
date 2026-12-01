import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    a = [int(v) for v in data[2:2 + n]]
    out = []
    pos = 2 + n
    for _ in range(q):
        x, k = int(data[pos]), int(data[pos + 1])
        pos += 2
        # The answer is a window a[L..L + k - 1]. Find the first L in [0, n - k] whose window is at least
        # as good as the window 1 step right: x - a[L] <= a[L + k] - x (true at L = n - k).
        lo, hi = 0, n - k
        while lo < hi:
            mid = lo + (hi - lo) // 2
            if x - a[mid] <= a[mid + k] - x:   # viz: probe
                hi = mid
            else:
                lo = mid + 1
        L = lo
        out.append(" ".join(map(str, a[L:L + k])))   # viz: answer
    sys.stdout.write("\n".join(out) + "\n")


main()

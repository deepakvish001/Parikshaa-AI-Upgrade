import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    p = [int(v) for v in data[2:2 + n]]
    out = []
    for k in range(q):
        b = int(data[2 + n + k])
        # Last true: the last index with p[mid] <= b. -1 means even day 1 is too costly.
        ans = -1
        lo, hi = 0, n - 1
        while lo <= hi:
            mid = lo + (hi - lo) // 2
            if p[mid] <= b:
                ans = mid  # viz: affordable
                lo = mid + 1
            else:
                hi = mid - 1  # viz: too-costly
        out.append(str(ans + 1))  # viz: answer
    sys.stdout.write("\n".join(out) + "\n")


main()

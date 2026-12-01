import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    a = [int(v) for v in data[2:2 + n]]   # pole heights in road order, poles 1..n at indexes 0..n-1
    # pm[i] = the tallest of poles 1..i+1. It never goes down, so "pm[i] >= h" is a first-true test.
    pm = [0] * n
    best = 0
    for i in range(n):
        best = max(best, a[i])
        pm[i] = best   # viz: build
    out = []
    for k in range(q):
        h = int(data[2 + n + k])
        # first true: the first index whose prefix maximum is >= h; ans stays -1 if there is none
        lo, hi = 0, n - 1
        ans = -1
        while lo <= hi:
            mid = lo + (hi - lo) // 2
            if pm[mid] >= h:
                ans = mid + 1   # pole numbers are 1-based
                hi = mid - 1
            else:
                lo = mid + 1
        out.append(ans)   # viz: answer
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()

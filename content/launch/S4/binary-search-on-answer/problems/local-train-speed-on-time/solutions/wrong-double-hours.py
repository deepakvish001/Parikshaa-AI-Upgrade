import math
import sys

# Wrong: reads H as a float and adds the hours as floats. On a tight test the true trip time
# equals H exactly, but the float sum lands a hair above H, so the right speed is rejected.


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    H = float(data[1])
    d = [int(x) for x in data[2:2 + n]]

    def trip(s):
        t = 0.0
        for x in d[:-1]:
            t += math.ceil(x / s)
        return t + d[-1] / s

    lo, hi, ans = 1, 100 * max(d), -1
    while lo <= hi:
        mid = lo + (hi - lo) // 2
        if trip(mid) <= H:
            ans = mid
            hi = mid - 1
        else:
            lo = mid + 1
    print(ans)


main()

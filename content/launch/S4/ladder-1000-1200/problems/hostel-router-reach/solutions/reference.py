import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, m = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    b = sorted(int(x) for x in data[2 + n:2 + n + m])
    r = 0
    for i in range(n):
        x = a[i]
        # Closed search: the first router at or after x. If there is none, j stays m.
        lo, hi, j = 0, m - 1, m
        while lo <= hi:
            mid = lo + (hi - lo) // 2
            if b[mid] >= x:
                j = mid
                hi = mid - 1
            else:
                lo = mid + 1
        # The nearest router is b[j] (just after) or b[j - 1] (just before).
        d = 2 * 10**9 + 1
        if j < m:
            d = b[j] - x
        if j > 0:
            d = min(d, x - b[j - 1])
        r = max(r, d)  # viz: room
    sys.stdout.write(f"{r}\n")  # viz: done


main()

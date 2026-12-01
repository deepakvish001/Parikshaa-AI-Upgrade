import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, p = int(data[0]), int(data[1])
    h = sorted(int(x) for x in data[2:2 + n])
    lo, hi, ans = 0, h[-1] - h[0], h[-1] - h[0]   # with x = the whole spread, any p pairs are allowed
    while lo <= hi:
        mid = lo + (hi - lo) // 2
        # check: greedy from the lowest altitude, pair neighbours whose gap is at most mid
        cnt = 0
        i = 0
        while i + 1 < n and cnt < p:
            if h[i + 1] - h[i] <= mid:
                cnt += 1
                i += 2
            else:
                i += 1
        if cnt >= p:   # viz: check
            ans = mid
            hi = mid - 1
        else:
            lo = mid + 1
    print(ans)   # viz: answer


main()

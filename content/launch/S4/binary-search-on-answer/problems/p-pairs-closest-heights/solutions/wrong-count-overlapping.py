import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, p = int(data[0]), int(data[1])
    h = sorted(int(x) for x in data[2:2 + n])
    lo, hi, ans = 0, h[-1] - h[0], h[-1] - h[0]
    while lo <= hi:
        mid = lo + (hi - lo) // 2
        # Mistake: counts every neighbour gap that is at most mid, so 1 satellite can sit in 2 "pairs".
        cnt = 0
        for i in range(n - 1):
            if h[i + 1] - h[i] <= mid:
                cnt += 1
        if cnt >= p:
            ans = mid
            hi = mid - 1
        else:
            lo = mid + 1
    print(ans)


main()

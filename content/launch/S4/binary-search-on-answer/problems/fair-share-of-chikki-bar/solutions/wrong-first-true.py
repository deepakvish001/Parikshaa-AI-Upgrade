import sys

# Wrong: copies the "minimise" template, ans = mid; hi = mid - 1, onto a "maximise" problem.
# The check is true for every small x, so the search walks left and prints the smallest true, 1.


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    s = [int(x) for x in data[2:2 + n]]
    need = k + 1

    def parts(x):
        cnt, cur = 0, 0
        for v in s:
            cur += v
            if cur >= x:
                cnt += 1
                cur = 0
        return cnt

    lo, hi, ans = 1, sum(s) // need, 1
    while lo <= hi:
        mid = lo + (hi - lo) // 2
        if parts(mid) >= need:
            ans = mid
            hi = mid - 1
        else:
            lo = mid + 1
    print(ans)


main()

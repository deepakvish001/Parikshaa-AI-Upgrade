import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    s = [int(x) for x in data[2:2 + n]]
    need = k + 1   # the bar is cut k times into k + 1 parts

    def parts(x):
        # greedy: close a part as soon as it is sweet enough; the sweet-poor tail joins the last part
        cnt, cur = 0, 0
        for v in s:
            cur += v
            if cur >= x:
                cnt += 1
                cur = 0
                if cnt == need:
                    return cnt   # enough parts already: stop early
        return cnt

    lo, hi = 1, sum(s) // need   # the least sweet part is at most the average
    ans = 1
    while lo <= hi:
        mid = lo + (hi - lo) // 2
        c = parts(mid)
        if c >= need:
            ans = mid   # viz: yes
            lo = mid + 1
        else:
            hi = mid - 1   # viz: no
    print(ans)


main()

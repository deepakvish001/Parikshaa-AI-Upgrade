import sys


def count_le(p, d, x):
    # How many combos cost at most x? p and d are sorted; j only moves left while i moves right.
    j = len(d) - 1
    cnt = 0
    for price in p:
        while j >= 0 and price + d[j] > x:
            j -= 1
        if j < 0:
            break   # every later paratha is dearer still: no drink fits
        cnt += j + 1
    return cnt


def main():
    data = sys.stdin.buffer.read().split()
    n, m, k = int(data[0]), int(data[1]), int(data[2])
    p = sorted(int(t) for t in data[3:3 + n])
    d = sorted(int(t) for t in data[3 + n:3 + n + m])
    lo, hi = p[0] + d[0], p[-1] + d[-1]   # the cheapest and the dearest combo
    ans = hi
    while lo <= hi:
        mid = lo + (hi - lo) // 2
        c = count_le(p, d, mid)
        if c >= k:
            ans = mid   # viz: yes
            hi = mid - 1
        else:
            lo = mid + 1   # viz: no
    same = count_le(p, d, ans) - count_le(p, d, ans - 1)   # viz: tie
    sys.stdout.write(f"{ans} {same}\n")


main()

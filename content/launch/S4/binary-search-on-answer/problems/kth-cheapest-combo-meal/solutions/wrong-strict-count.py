import sys


def count_below(p, d, x):
    # Mistake: counts the combos that cost LESS than x, so the search lands 1 rupee too high.
    j = len(d) - 1
    cnt = 0
    for price in p:
        while j >= 0 and price + d[j] >= x:
            j -= 1
        if j < 0:
            break
        cnt += j + 1
    return cnt


def main():
    data = sys.stdin.buffer.read().split()
    n, m, k = int(data[0]), int(data[1]), int(data[2])
    p = sorted(int(t) for t in data[3:3 + n])
    d = sorted(int(t) for t in data[3 + n:3 + n + m])
    lo, hi = p[0] + d[0], p[-1] + d[-1]
    ans = hi
    while lo <= hi:
        mid = lo + (hi - lo) // 2
        if count_below(p, d, mid) >= k:
            ans = mid
            hi = mid - 1
        else:
            lo = mid + 1
    same = count_below(p, d, ans + 1) - count_below(p, d, ans)
    print(ans, same)


main()

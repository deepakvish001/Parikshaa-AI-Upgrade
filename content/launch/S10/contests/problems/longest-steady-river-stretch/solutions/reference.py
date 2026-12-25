import sys


def steady_stretch(n, d, h, q, l, r):
    # h[0..n-1] are the readings; question k covers days l[k]..r[k], counted from 1. Return q lengths.
    far = [0] * n
    high, low = [0] * n, [0] * n
    hh = ht = lh = lt = 0
    end = 0
    for i in range(n):
        while end < n:
            v = h[end]
            top = max(h[high[hh]], v) if hh < ht else v
            bottom = min(h[low[lh]], v) if lh < lt else v
            if top - bottom > d:
                break
            while hh < ht and h[high[ht - 1]] <= v:
                ht -= 1
            high[ht] = end
            ht += 1
            while lh < lt and h[low[lt - 1]] >= v:
                lt -= 1
            low[lt] = end
            lt += 1
            end += 1
        far[i] = end - 1  # viz: reach
        if high[hh] == i:
            hh += 1
        if low[lh] == i:
            lh += 1
    table = [[far[i] - i + 1 for i in range(n)]]
    w = 1
    while 2 * w <= n:
        row = table[-1]
        table.append(list(map(max, row[:-w], row[w:])))
        w *= 2
    answer = []
    for k in range(q):
        a, b = l[k] - 1, r[k] - 1
        lo, hi = a, b
        while lo < hi:
            mid = (lo + hi) // 2
            if far[mid] >= b:
                hi = mid
            else:
                lo = mid + 1
        best = b - lo + 1
        if lo > a:
            j = (lo - a).bit_length() - 1
            best = max(best, table[j][a], table[j][lo - (1 << j)])
        answer.append(best)  # viz: ask
    return answer


def main():
    data = sys.stdin.read().split()
    n, q, d = int(data[0]), int(data[1]), int(data[2])
    h = [int(x) for x in data[3:3 + n]]
    l = [int(x) for x in data[3 + n::2]]
    r = [int(x) for x in data[4 + n::2]]
    print("\n".join(map(str, steady_stretch(n, d, h, q, l, r))))


main()

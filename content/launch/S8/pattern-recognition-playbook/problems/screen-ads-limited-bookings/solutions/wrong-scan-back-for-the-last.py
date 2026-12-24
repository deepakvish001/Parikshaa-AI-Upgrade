import sys
from bisect import bisect_right


def best_pay(g, k, l, r, p):
    ads = sorted(zip(r, l, p))
    ends = [ad[0] for ad in ads]
    n = len(ads)
    before = [bisect_right(ends, ad[1] - g) for ad in ads]
    row = [0] * (n + 1)
    for _ in range(min(k, n)):
        new = [0] * (n + 1)
        for i in range(n):
            j = i
            while j > 0 and ends[j - 1] > ads[i][1] - g:
                j -= 1
            take = row[j] + ads[i][2]
            new[i + 1] = take if take > new[i] else new[i]  # viz: ad
        row = new
    return row[n]


def main():
    d = list(map(int, sys.stdin.read().split()))
    print(best_pay(d[2], d[1], d[3::3], d[4::3], d[5::3]))


main()

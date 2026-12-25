import sys
from bisect import bisect_right


def max_served(w, p, need, money):
    free = [True] * len(w)
    served = 0
    for j in sorted(range(len(need)), key=lambda j: -need[j]):
        best = -1
        for i in range(len(w)):
            if free[i] and w[i] >= need[j] and p[i] <= money[j] and (best < 0 or p[i] > p[best]):
                best = i
        if best >= 0:
            free[best] = False
            served += 1
    return served
    n = len(w)
    by_price = sorted(range(n), key=lambda i: p[i])
    prices = [p[i] for i in by_price]
    spot = [0] * n
    for r, i in enumerate(by_price):
        spot[i] = r + 1
    tree = [0] * (n + 1)

    def change(at, by):
        while at <= n:
            tree[at] += by
            at += at & -at

    heavy = sorted(range(n), key=lambda i: -w[i])
    added = 0
    served = 0
    step = 1 << n.bit_length()
    for j in sorted(range(len(need)), key=lambda j: -need[j]):
        while added < n and w[heavy[added]] >= need[j]:
            change(spot[heavy[added]], 1)  # viz: add
            added += 1
        at = bisect_right(prices, money[j])
        count = 0
        while at:
            count += tree[at]
            at &= at - 1
        if count == 0:
            continue
        pos, rest, jump = 0, count, step
        while jump:
            if pos + jump <= n and tree[pos + jump] < rest:
                pos += jump
                rest -= tree[pos]
            jump >>= 1
        change(pos + 1, -1)
        served += 1  # viz: give
    return served


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, m = d[:2]
    at = 2 + 2 * n
    print(max_served(d[2:at:2], d[3:at:2], d[at::2], d[at + 1::2]))


main()

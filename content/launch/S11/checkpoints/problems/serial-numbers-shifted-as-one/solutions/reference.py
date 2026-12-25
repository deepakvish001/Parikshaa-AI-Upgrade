import sys


def hidden_roster(m, n, p, t):
    # p is the roster, t the log. Return (count, smallest start, from 1).
    mod = 2147483647
    bases = [random.randrange(2, mod - 1), random.randrange(2, mod - 1)]
    powers = []
    for z in bases:
        row = [1] * 1000001
        for i in range(1, 1000001):
            row[i] = row[i - 1] * z % mod
        powers.append(row)
    one, two = powers
    want_one = sum(one[v] for v in p) % mod
    want_two = sum(two[v] for v in p) % mod
    target = sum(p)
    have_one = have_two = total_sum = 0
    total, first = 0, 0
    for i in range(n):
        v = t[i]
        have_one += one[v]
        have_two += two[v]
        total_sum += v
        if i >= m:
            out = t[i - m]
            have_one -= one[out]
            have_two -= two[out]
            total_sum -= out
        if i >= m - 1:
            d, rest = divmod(total_sum - target, m)
            if rest == 0:  # viz: same
                if d >= 0:
                    ok = (have_one - want_one * one[d]) % mod == 0 and (have_two - want_two * two[d]) % mod == 0
                else:
                    ok = (have_one * one[-d] - want_one) % mod == 0 and (have_two * two[-d] - want_two) % mod == 0
                if ok:
                    total += 1
                    if first == 0:
                        first = i - m + 2
    return total, first


def main():
    data = list(map(int, sys.stdin.read().split()))
    m, n = data[0], data[1]
    print(*hidden_roster(m, n, data[2:2 + m], data[2 + m:]))


import random

main()

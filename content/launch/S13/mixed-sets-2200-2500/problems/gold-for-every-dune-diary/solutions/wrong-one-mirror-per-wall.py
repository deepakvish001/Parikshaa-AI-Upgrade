import sys


MOD = 1000000007


def diary_gold(n, d, gold):
    # gold[k] is paid for exactly k different dunes, k = 1..n+1 (gold[0] is not used).
    d = abs(d)
    if d > n or (n - d) % 2 == 1:
        return 0
    inverse = [0, 1] + [0] * n
    for i in range(2, n + 1):
        inverse[i] = (MOD - MOD // i) * inverse[MOD % i] % MOD
    row = [1] * (n + 1)  # row[i] = C(n, i)
    for i in range(n):
        row[i + 1] = row[i] * (n - i) % MOD * inverse[i + 1] % MOD
    pre = [0] * (n + 2)
    for i in range(n + 1):
        pre[i + 1] = pre[i] + row[i]
    middle = (n + d) // 2
    inside = [0] * (n + 3)  # inside[k + 1]: walks in a window of k dunes, over all its places
    total = 0
    for k in range(d + 1, n + 2):
        period = k + 1
        starts = k - d
        direct = mirrored = 0
        i = middle - period
        while i <= min(n, middle + period):
            if i >= 0:
                direct += row[i]
            lo = i + 1 if i >= 0 else 0
            hi = i + starts if i + starts < n else n
            if lo <= hi:
                mirrored += pre[hi + 1] - pre[lo]
            i += period
        inside[k + 1] = (direct % MOD * starts - mirrored) % MOD  # viz: width
        exact = inside[k + 1] - 2 * inside[k] + inside[k - 1]
        total = (total + exact * gold[k]) % MOD
    return total


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, d = data[0], data[1]
    print(diary_gold(n, d, [0] + data[2:]))


main()

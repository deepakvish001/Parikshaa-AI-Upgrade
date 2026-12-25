import sys
from math import gcd


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, a = data[0], data[1:]
    splits = []
    for mask in range(1, 1 << (n - 1)):
        one, two = a[0], 0
        for i in range(n - 1):
            if mask >> i & 1:
                two = gcd(two, a[i + 1])
            else:
                one = gcd(one, a[i + 1])
        splits.append((two, one))
    splits.sort(reverse=True)
    ladles, x = {1}, a[0]
    for p in range(2, 1001):
        while x % p == 0:
            x //= p
            ladles |= {g * p for g in ladles}
    total = 0
    for g in ladles:
        for two, one in splits:
            if one % g == 0:
                total += two
                break
    print(total % 998244353)


main()

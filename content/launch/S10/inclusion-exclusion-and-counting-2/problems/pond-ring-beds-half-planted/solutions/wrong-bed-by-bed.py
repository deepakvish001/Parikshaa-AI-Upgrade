import sys


MOD = 1000000007


def count_plantings(n, k, beds):
    other = k - 1
    if not beds:
        return (pow(other, n, MOD) + (other if n % 2 == 0 else -other)) % MOD
    beds = sorted(beds)
    share = pow(k, MOD - 2, MOD)
    total = 1
    for i, (p, c) in enumerate(beds):
        q, d = beds[(i + 1) % len(beds)]
        gap = (q - p - 1) % n
        sign = 1 if (gap + 1) % 2 == 0 else -1
        extra = sign * other if c == d else -sign
        same, differ = (1, 0)
        for _ in range(gap + 1):
            same, differ = differ, (same * other + differ * (other - 1)) % MOD
        ways = same if c == d else differ * pow(other, MOD - 2, MOD) % MOD
        total = total * ways % MOD  # viz: gap
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k, m = data[:3]
    beds = [(data[3 + 2 * i], data[4 + 2 * i]) for i in range(m)]
    print(count_plantings(n, k, beds))


main()

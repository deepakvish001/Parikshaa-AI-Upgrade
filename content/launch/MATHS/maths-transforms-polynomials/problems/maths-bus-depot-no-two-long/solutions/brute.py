import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, t = data[0], data[1]
    a = [0] + data[2:]
    short = [1] + [0] * n
    long_ = [0] * (n + 1)
    for m in range(1, n + 1):
        for length in range(1, m + 1):
            before = m - length
            if length <= t:
                short[m] += a[length] * (short[before] + long_[before])
            else:
                long_[m] += a[length] * short[before]
        short[m] %= 998244353
        long_[m] %= 998244353
    print(*[(short[m] + long_[m]) % 998244353 for m in range(1, n + 1)])


main()

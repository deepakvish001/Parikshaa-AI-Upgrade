import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k, m = data[:3]
    a = data[3:]
    bits = max(a).bit_length()
    good = []
    for x in range(1 << bits):
        falls = 0
        for i in range(n - 1):
            if a[i] ^ x > a[i + 1] ^ x:
                falls += 1
        if falls <= k:
            good.append(x)
    if not good or m > len(good) << (30 - bits):
        print(-1)
        return
    high, low = divmod(m - 1, len(good))
    print(high << bits | good[low])


main()

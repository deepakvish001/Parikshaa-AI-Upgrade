import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q, m, k = data[:4]
    mixes = data[4:4 + n]
    print(*[sum(1 for x in mixes if bin(x & ~s).count("1") <= k) for s in data[4 + n:]])


main()

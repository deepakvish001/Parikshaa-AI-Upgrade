import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, K = data[0], data[1]
    a = data[2:]
    mod = 998244353
    ways = [1] + [0] * n
    for i in range(1, n + 1):
        best = total = 0
        for j in range(i - 1, max(-1, i - K - 1), -1):
            if a[j] > best:
                best = a[j]
            total = (total + ways[j] * best) % mod
        ways[i] = total
    print(ways[n])


main()

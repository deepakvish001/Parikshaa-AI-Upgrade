import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, K = data[0], data[1]
    a = data[2:]
    total = 0
    for cuts in range(1 << (n - 1)):
        ways, start = 1, 0
        for i in range(n):
            if i == n - 1 or cuts >> i & 1:
                if i - start + 1 > K:
                    ways = 0
                    break
                ways *= max(a[start:i + 1])
                start = i + 1
        total += ways
    print(total % 998244353)


main()

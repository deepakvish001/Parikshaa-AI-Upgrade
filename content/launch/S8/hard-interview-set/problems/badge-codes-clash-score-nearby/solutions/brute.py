import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, d, k = data[:3]
    a = data[3:]
    print(sum(1 for j in range(n) for i in range(max(0, j - d), j) if a[i] ^ a[j] >= k))


main()

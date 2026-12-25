import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, x, a = data[0], data[1], data[2], data[3:]
    print(*[sum(sorted(a[i:i + m])[:x]) for i in range(n - m + 1)])


main()

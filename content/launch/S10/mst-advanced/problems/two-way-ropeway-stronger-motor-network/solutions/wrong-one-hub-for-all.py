import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    a, b = data[1:1 + n], data[1 + n:1 + 2 * n]
    hub = min(range(n), key=lambda i: a[i] + b[i])
    print(sum(max(a[i] + b[hub], a[hub] + b[i]) for i in range(n) if i != hub))


main()

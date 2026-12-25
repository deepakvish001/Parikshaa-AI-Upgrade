import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    a, b = data[1:1 + n], data[1 + n:1 + 2 * n]
    order = sorted(range(n), key=lambda i: (a[i] - b[i], a[i]))
    print(sum(max(a[i] + b[j], a[j] + b[i]) for i, j in zip(order, order[1:])))


main()

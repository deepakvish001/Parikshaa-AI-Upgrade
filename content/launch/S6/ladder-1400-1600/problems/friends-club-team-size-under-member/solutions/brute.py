import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]

    def size(k):
        if k > n:
            return 0
        a, b, left, right = k, k, 0, 0
        while a <= n:
            a, left = 2 * a, left + 1
        while b <= n:
            b, right = 2 * b + 1, right + 1
        if left == right:
            return 2 ** left - 1
        return 1 + size(2 * k) + size(2 * k + 1)

    print(*[size(k) for k in data[2:]])


main()

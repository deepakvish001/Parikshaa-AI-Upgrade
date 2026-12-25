import sys


def main():
    n, d, h, r = map(int, sys.stdin.read().split())
    sys.setrecursionlimit(10000)
    m = 998244353
    inv = pow(n, -1, m)

    def wait(i, j):
        if i + j // d >= n:
            return 0
        return (1 + i * inv * wait(i, j + 1) + (n - i) * inv * wait(i + 1, j)) % m

    print(wait(h, r))


main()

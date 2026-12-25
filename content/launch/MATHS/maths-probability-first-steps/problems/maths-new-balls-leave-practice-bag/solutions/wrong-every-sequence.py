import sys


sys.setrecursionlimit(10000)
M = 998244353


def main():
    n, r, k, s = map(int, sys.stdin.read().split())

    def go(left, out):
        if left == 0:
            return 1 if out == s else 0
        inside = pow(n - out, M - 2, M)
        total = 0
        if r > out:
            total += (r - out) * inside * go(left - 1, out + 1)
        total += (n - r) * inside * go(left - 1, out)
        return total % M

    print(go(k, 0))


main()

import sys


def value(x):
    if x == 0:
        return 0
    return max(x, value(x // a) + value(x // b) + value(x // c) - f)


n, a, b, c, f = map(int, sys.stdin.read().split())
print(value(n))

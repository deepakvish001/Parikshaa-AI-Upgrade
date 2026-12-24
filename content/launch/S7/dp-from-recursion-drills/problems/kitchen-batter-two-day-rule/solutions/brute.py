import sys


def cups(day, a, b, p, q):
    if day == 1:
        return a
    if day == 2:
        return b
    return p * cups(day - 1, a, b, p, q) + q * cups(day - 2, a, b, p, q)


n, a, b, p, q = map(int, sys.stdin.read().split())
print(cups(n, a, b, p, q) % 1000000007)

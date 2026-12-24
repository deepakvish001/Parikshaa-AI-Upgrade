import sys


def walk(at, n, bad):
    if at == n:
        return 1
    total = 0
    for jump in (1, 2, 3):
        if at + jump <= n and at + jump not in bad:
            total += walk(at + jump, n, bad)
    return total


data = [int(x) for x in sys.stdin.read().split()]
print(walk(0, data[0], set(data[2:])) % 1000000007)

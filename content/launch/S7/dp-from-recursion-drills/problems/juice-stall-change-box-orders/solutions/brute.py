import sys


def go(i, j):
    box = c + i - j
    if box < 0 or box > m:
        return 0
    if i == a and j == b:
        return 1
    total = 0
    if i < a:
        total += go(i + 1, j)
    if j < b:
        total += go(i, j + 1)
    return total


a, b, c, m = map(int, sys.stdin.read().split())
sys.setrecursionlimit(10000)
print(go(0, 0) % 1000000007)

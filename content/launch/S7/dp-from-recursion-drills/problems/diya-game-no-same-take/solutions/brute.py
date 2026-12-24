import sys


def wins(left, last):
    return any(m <= left and m != last and not wins(left - m, m) for m in moves)


sys.setrecursionlimit(200000)
data = list(map(int, sys.stdin.read().split()))
n, moves = data[0], data[2:]
print(next((m for m in moves if m <= n and not wins(n - m, m)), 0))

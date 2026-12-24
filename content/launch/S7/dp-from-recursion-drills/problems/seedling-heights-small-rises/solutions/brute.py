import sys


def go(i, last):
    if i == n:
        return 0
    best = go(i + 1, last)
    if last is None or 0 < h[i] - last <= d:
        best = max(best, 1 + go(i + 1, h[i]))
    return best


data = list(map(int, sys.stdin.read().split()))
n, d, h = data[0], data[1], data[2:]
sys.setrecursionlimit(5000)
print(go(0, None))

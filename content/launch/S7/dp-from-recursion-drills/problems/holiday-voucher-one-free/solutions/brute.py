import sys


def go(i, money, used):
    if i == n:
        return 0
    c, j = items[i]
    best = go(i + 1, money, used)
    if c <= money:
        best = max(best, j + go(i + 1, money - c, used))
    if not used and c <= v:
        best = max(best, j + go(i + 1, money, True))
    return best


data = list(map(int, sys.stdin.read().split()))
n, b, v = data[0], data[1], data[2]
items = list(zip(data[3::2], data[4::2]))
sys.setrecursionlimit(5000)
print(go(0, b, False))

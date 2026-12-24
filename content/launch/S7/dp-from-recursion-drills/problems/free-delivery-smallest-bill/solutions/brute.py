import sys


def go(i, total):
    if i == n:
        return total if total >= t else 10**9
    return min(go(i + 1, total), go(i + 1, total + price[i]))


data = list(map(int, sys.stdin.read().split()))
n, t, price = data[0], data[1], data[2:]
best = go(0, 0)
print(best if best < 10**9 else -1)

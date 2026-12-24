import sys

n, m = map(int, sys.stdin.read().split())
downs, rights = n - 1, m - 1
value = 1 if downs <= rights + 1 else 0
for i in range(downs):
    value = value * (rights + 1 - i) // (i + 1)
print(value)

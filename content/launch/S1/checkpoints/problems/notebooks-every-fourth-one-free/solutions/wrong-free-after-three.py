import sys


n, p = map(int, sys.stdin.read().split())
free = n // 3  # viz: a
paid = n - free  # viz: b
bill = paid * p  # viz: c
print(bill)  # viz: d

import sys


n, p = map(int, sys.stdin.read().split())
free = n // 4  # viz: a
paid = free * 3  # viz: b
bill = paid * p  # viz: c
print(bill)  # viz: d

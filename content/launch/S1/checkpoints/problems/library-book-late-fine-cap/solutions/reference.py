import sys


d, p = map(int, sys.stdin.read().split())
late = d - 7  # viz: a
if late < 0:
    late = 0
fine = late * 3  # viz: b
if fine > p:
    fine = p  # viz: c
print(fine)  # viz: e

import sys
m, s, p, c = map(int, sys.stdin.read().split())
tickets = s * p  # viz: one
each = tickets - c  # viz: cost
total = tickets * m - c  # viz: all
print(total)  # viz: show

import sys
m, s, p, c = map(int, sys.stdin.read().split())
tickets = s * p  # viz: one
each = tickets - c  # viz: cost
total = each * m  # viz: all
print(max(total, 0))  # viz: show

import sys
m, p, e = map(int, sys.stdin.read().split())
ways = 0
for pens in range(1, m // p + 1):
    left = m - pens * p  # viz: try
    if left % e == 0:
        ways += 1
print(ways)

import sys
m, p, e = map(int, sys.stdin.read().split())
ways = 0
for x in range(m + 1):
    for y in range(m + 1):
        if x * p + y * e == m:
            ways += 1
print(ways)

import sys

m, a, t = map(int, sys.stdin.read().split())
total = 0
for x in range(m):
    at = x * a % m
    length = 1
    while at > x:
        at = at * a % m
        length += 1
    if at == x and length <= t:
        total += 1
print(total)

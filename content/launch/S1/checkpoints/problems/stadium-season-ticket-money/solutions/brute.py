import sys
m, s, p, c = map(int, sys.stdin.read().split())
left = 0
for _ in range(m):
    left += s * p
    left -= c
print(left)

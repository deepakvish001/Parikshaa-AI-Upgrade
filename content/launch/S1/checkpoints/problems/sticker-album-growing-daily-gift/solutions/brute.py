import sys
have, need = map(int, sys.stdin.read().split())
d = 0
while have + sum(range(1, d + 1)) < need:
    d += 1
print(d)

import sys
have, need = map(int, sys.stdin.read().split())
day = 0
have = 0
while have < need:
    day += 1
    have += day  # viz: give
print(day)

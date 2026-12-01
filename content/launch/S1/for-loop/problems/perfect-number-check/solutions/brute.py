# Adds every number from 1 to n - 1 that divides n, the plain meaning of
# "divisors other than itself". It needs n rounds, so it is only for small n.
import sys

n = int(sys.stdin.read().split()[0])
total = 0
for d in range(1, n):
    if n % d == 0:
        total += d
print("PERFECT" if total == n else "NOT PERFECT")

# Tries every d from 2 up to n itself and stops at the first one that divides n.
# No square-root stop, so a prime n costs about n rounds: only for small n.
import sys

n = int(sys.stdin.read().split()[0])
d = 2
while d <= n:
    if n % d == 0:
        break
    d += 1
print(d)

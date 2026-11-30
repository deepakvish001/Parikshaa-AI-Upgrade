# Tries every number from 1 to n and counts the ones that divide n exactly.
# It is the plain meaning of "divisor", but it needs n rounds, so it is only for small n.
import sys

n = int(sys.stdin.read().split()[0])
count = 0
for d in range(1, n + 1):
    if n % d == 0:
        count += 1
print(count)

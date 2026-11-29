# Counts every divisor of n from 1 to n, with no flag and no break.
# A prime has exactly 2 divisors (1 and itself); 1 has only 1. About n rounds: only for small n.
import sys

n = int(sys.stdin.read().split()[0])
count = 0
for d in range(1, n + 1):
    if n % d == 0:
        count += 1
print("PRIME" if count == 2 else "NOT PRIME")

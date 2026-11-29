# Uses the plain definition: m is prime when no d from 2 to the whole square root of m divides it.
# It checks all such d with any(), with no flag and no break, and walks m up one by one.
import math
import sys

n = int(sys.stdin.read().split()[0])
m = n + 1
while any(m % d == 0 for d in range(2, math.isqrt(m) + 1)):
    m += 1
print(m)

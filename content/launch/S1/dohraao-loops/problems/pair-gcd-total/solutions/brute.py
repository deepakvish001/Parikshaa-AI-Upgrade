# The literal way: for every pair, try each d from i down to 1 and stop at the first d that
# divides both i and j. That d is the biggest common divisor. Slow (about n^3 / 6 steps), but plain.
import sys

n = int(sys.stdin.read().split()[0])
total = 0
for i in range(1, n + 1):
    for j in range(i + 1, n + 1):
        d = i
        while i % d != 0 or j % d != 0:
            d -= 1
        total += d
print(total)

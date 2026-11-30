# Adds the rows one by one: 1 + 2 + ... + n, the long way.
import sys

n = int(sys.stdin.read().split()[0])
total = 0
for row in range(1, n + 1):
    total += row
print(total)

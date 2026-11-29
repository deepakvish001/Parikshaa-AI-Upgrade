# Counts the squares size by size: a k x k square can start in (n - k + 1) columns
# and (n - k + 1) rows, so there are (n - k + 1) ** 2 of them.
import sys

data = sys.stdin.read().split()
n = int(data[0])
total = 0
for k in range(1, n + 1):
    total += (n - k + 1) * (n - k + 1)
print(total)

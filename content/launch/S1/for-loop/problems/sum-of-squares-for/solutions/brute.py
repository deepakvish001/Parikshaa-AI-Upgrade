# Builds every layer row by row: layer i has i rows, and each row has i oranges.
# So it adds i, i times, and never uses the shortcut i * i. Slow (about n * n / 2 steps), but a fair check.
import sys

n = int(sys.stdin.read().split()[0])
total = 0
for i in range(1, n + 1):
    for row in range(i):
        total += i
print(total)

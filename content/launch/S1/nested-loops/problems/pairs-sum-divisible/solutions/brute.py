# The full grid, the long way: j runs from 1 to n, so every pair (i, j) with i != j
# is seen 2 times, once from each side. Count them all, then halve the total.
import sys

n, k = (int(x) for x in sys.stdin.read().split()[:2])
ordered = 0
for i in range(1, n + 1):
    for j in range(1, n + 1):
        if i != j and (i + j) % k == 0:
            ordered += 1
print(ordered // 2)

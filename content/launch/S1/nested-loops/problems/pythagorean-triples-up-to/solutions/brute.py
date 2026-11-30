# 3 nested loops, no square roots: try every a < b < c <= n and test a*a + b*b == c*c.
# About n^3 / 6 steps, fine for small n only; used as a check.
import sys

n = int(sys.stdin.read().split()[0])
count = 0
for a in range(1, n + 1):
    for b in range(a + 1, n + 1):
        for c in range(b + 1, n + 1):
            if a * a + b * b == c * c:
                count += 1
print(count)

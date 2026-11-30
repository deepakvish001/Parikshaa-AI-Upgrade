# The literal way: Python integers never overflow, so compute the real F(n) with no mod at all,
# and take the remainder only at the end. Slow for big n, because F(n) gets huge.
import sys

n = int(sys.stdin.read().split()[0])
a, b = 0, 1
k = 0
while k < n:
    a, b = b, a + b
    k += 1
print(a % 1000000007)

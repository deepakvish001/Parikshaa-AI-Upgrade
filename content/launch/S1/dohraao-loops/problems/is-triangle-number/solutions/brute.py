# Tries k = 1, 2, 3, ... and works out 1 + 2 + ... + k fresh each time with the formula
# k * (k + 1) / 2, instead of keeping a running total. It stops at the first k whose sum is not below n.
import sys

n = int(sys.stdin.read().split()[0])
k = 1
while k * (k + 1) // 2 < n:
    k += 1
if k * (k + 1) // 2 == n:
    print("YES", k)
else:
    print("NO")

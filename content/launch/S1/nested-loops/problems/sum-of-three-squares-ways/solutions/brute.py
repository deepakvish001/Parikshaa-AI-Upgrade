# 3 plain loops over a <= b <= c, each side at most the square root of n, and a direct check of the sum.
# No square roots of the rest and no perfect-square test.
import sys

n = int(sys.stdin.read().split()[0])
top = 0
while (top + 1) * (top + 1) <= n:
    top += 1
ways = 0
for a in range(0, top + 1):
    for b in range(a, top + 1):
        for c in range(b, top + 1):
            if a * a + b * b + c * c == n:
                ways += 1
print(ways)

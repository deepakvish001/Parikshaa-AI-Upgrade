# Builds the divisor sums of all numbers up to n at once: every d adds itself to each of its
# multiples 2d, 3d, ... Then it checks every pair a < b <= n with 2 plain loops over the list.
import sys

n = int(sys.stdin.read().split()[0])
s = [0] * (n + 1)
for d in range(1, n // 2 + 1):
    for m in range(2 * d, n + 1, d):
        s[m] += d
pairs = []
for a in range(1, n + 1):
    b = s[a]
    if a < b <= n and s[b] == a:
        pairs.append((a, b))
if pairs:
    for a, b in pairs:
        print(a, b)
else:
    print("NONE")

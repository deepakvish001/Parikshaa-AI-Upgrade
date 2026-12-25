import sys
from math import gcd

data = sys.stdin.read().split()
n = int(data[0])
a = [int(x) for x in data[1 : n + 1]]
longest = 0
total = 0
for left in range(n):
    common = 0
    for right in range(left, n):
        common = gcd(common, a[right])
        if common >= right - left + 1:
            total += 1
            longest = max(longest, right - left + 1)
print(longest, total)

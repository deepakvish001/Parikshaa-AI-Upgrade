import sys

# Brute force: for every i, sort a copy of the first i + 1 values and compare it with the original.
# The first prefix that is not already sorted ends with the first step down at i.
data = sys.stdin.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
ans = 0
for i in range(1, n):
    prefix = a[:i + 1]
    if sorted(prefix) != prefix:
        ans = i
        break
print(ans)

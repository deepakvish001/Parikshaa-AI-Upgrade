# The simplest idea: for every stretch, find its lowest score with min() over k matches. O(n * k).
import sys

data = sys.stdin.read().split()
n, k = int(data[0]), int(data[1])
s = [int(v) for v in data[2:2 + n]]
best, start = -1, 0
for j in range(n - k + 1):
    low = min(s[j:j + k])
    if low > best:
        best, start = low, j
print(best, start + 1)

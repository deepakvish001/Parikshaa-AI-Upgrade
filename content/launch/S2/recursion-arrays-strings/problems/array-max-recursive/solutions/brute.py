import sys

# Brute force: Python's max, then list.index, which returns the first position of that value.
data = sys.stdin.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
best = max(a)
print(best, a.index(best))

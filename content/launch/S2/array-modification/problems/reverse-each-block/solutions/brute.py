import sys

# Brute force: cut the line into slices of k with Python slicing, reverse each slice
# into a new list, and join them.
data = sys.stdin.read().split()
n, k = int(data[0]), int(data[1])
a = [int(v) for v in data[2:2 + n]]
out = []
for start in range(0, n, k):
    out += a[start:start + k][::-1]
print(" ".join(map(str, out)))

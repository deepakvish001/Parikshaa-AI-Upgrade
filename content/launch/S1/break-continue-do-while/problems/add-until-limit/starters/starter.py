import sys

data = sys.stdin.read().split()
L, n = int(data[0]), int(data[1])   # L and n are already read; the sizes are int(data[2]), ..., int(data[n + 1])

# yahan likho: count = 0, total = 0 (64-bit); for each video read x; if total + x > L, break; else add x to total and 1 to count; print count and total

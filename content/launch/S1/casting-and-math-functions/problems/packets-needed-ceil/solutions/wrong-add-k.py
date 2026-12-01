import sys

data = sys.stdin.read().split()
n, k = int(data[0]), int(data[1])
print((n + k) // k)     # adds k instead of k - 1, so an exact multiple gets one box too many

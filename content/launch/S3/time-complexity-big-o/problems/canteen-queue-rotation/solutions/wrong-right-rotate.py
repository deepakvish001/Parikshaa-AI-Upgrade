import sys

# Bug: moves people from the back to the front (a right rotation) instead of front to back.
data = sys.stdin.read().split()
n, k = int(data[0]), int(data[1])
a = data[2:2 + n]
r = k % n
print(" ".join(a[n - r:] + a[:n - r]))

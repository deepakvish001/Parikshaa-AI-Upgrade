import sys

# Brute force: look at every box from 0 to n - 1, and keep a box only if its index is at least n - k,
# that is, if it is one of the last k boxes.
data = sys.stdin.read().split()
n, k = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]
kept = []
for i in range(n):
    if i >= n - k:
        kept.append(str(a[i]))
print(" ".join(kept))

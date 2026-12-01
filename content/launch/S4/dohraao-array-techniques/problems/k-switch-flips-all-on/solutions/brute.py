import sys

# Simulate the presses for real: walk left to right, and when a lamp is off, press the
# k lamps that start at it, flipping each one. O(n * k).
data = sys.stdin.read().split()
n, k = int(data[0]), int(data[1])
lamp = [int(ch) for ch in data[2]]
presses = 0
for i in range(n):
    if lamp[i] == 0:
        if i + k > n:
            presses = -1
            break
        presses += 1
        for j in range(i, i + k):
            lamp[j] ^= 1
print(presses)

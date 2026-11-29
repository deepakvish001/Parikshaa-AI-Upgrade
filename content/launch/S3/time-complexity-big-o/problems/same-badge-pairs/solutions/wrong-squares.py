import sys

# Bug: adds f^2 for each badge. That counts ordered pairs (i, j) and also i = j,
# so a badge worn 3 times adds 9 instead of 3.
data = sys.stdin.buffer.read().split()
n = int(data[0])
f = [0] * (10**6 + 1)
for i in range(n):
    f[int(data[1 + i])] += 1
print(sum(c * c for c in f))

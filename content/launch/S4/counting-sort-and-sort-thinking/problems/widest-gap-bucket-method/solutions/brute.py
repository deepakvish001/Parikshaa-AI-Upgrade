import sys

# Plainly correct: sort the values and take the largest difference between neighbours.
data = sys.stdin.read().split()
n = int(data[0])
a = sorted(int(x) for x in data[1:1 + n])
best = 0
for i in range(1, n):
    best = max(best, a[i] - a[i - 1])
print(best)

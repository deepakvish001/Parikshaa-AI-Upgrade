import sys

# Plainly correct: try every pair of days i <= j and keep the largest j - i with a[i] <= a[j].
data = sys.stdin.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
best = 0
for i in range(n):
    for j in range(i, n):
        if a[i] <= a[j] and j - i > best:
            best = j - i
print(best)

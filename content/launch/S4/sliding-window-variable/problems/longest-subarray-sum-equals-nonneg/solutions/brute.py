import sys

# Plainly correct: try every block a[i..j], keep its total, and remember the longest one
# whose total is exactly S.
data = sys.stdin.read().split()
n, S = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]
best = -1
for i in range(n):
    s = 0
    for j in range(i, n):
        s += a[j]
        if s == S and j - i + 1 > best:
            best = j - i + 1
print(best)

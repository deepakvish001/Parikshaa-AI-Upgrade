import sys

# Plainly correct: try every pair of positions i < j and count the ones within the budget.
data = sys.stdin.read().split()
n, x = int(data[0]), int(data[1])
a = [int(v) for v in data[2:2 + n]]
count = 0
for i in range(n):
    for j in range(i + 1, n):
        if a[i] + a[j] <= x:
            count += 1
print(count)

import sys

# Plainly correct: try every pair i < j, keep the largest AND and how many pairs reach it.
data = sys.stdin.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
best, count = -1, 0
for i in range(n):
    ai = a[i]
    for j in range(i + 1, n):
        v = ai & a[j]
        if v > best:
            best, count = v, 1
        elif v == best:
            count += 1
print(best, count)

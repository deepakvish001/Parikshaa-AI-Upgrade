import sys

# Plainly correct: add the amounts one by one, then look for the first position of the largest.
data = sys.stdin.read().split()
n = int(data[0])
a = [int(t) for t in data[1:1 + n]]
total = 0
for v in a:
    total += v
best = a[0]
for v in a:
    if v > best:
        best = v
pos = 0
for i in range(n):
    if a[i] == best:
        pos = i + 1
        break
print(total)
print(best, pos)

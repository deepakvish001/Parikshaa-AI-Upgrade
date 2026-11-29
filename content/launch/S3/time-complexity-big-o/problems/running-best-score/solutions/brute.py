import sys

# Plainly correct: for each round, look at every score so far and take the largest.
data = sys.stdin.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
out = []
for i in range(n):
    best = a[0]
    for j in range(i + 1):
        if a[j] > best:
            best = a[j]
    out.append(best)
print(" ".join(map(str, out)))

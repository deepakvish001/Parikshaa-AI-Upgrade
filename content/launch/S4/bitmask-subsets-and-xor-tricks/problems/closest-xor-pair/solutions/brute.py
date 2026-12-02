import sys

# Plainly correct: try every pair i < j and keep the smallest a[i] ^ a[j].
data = sys.stdin.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
best = None
for i in range(n):
    for j in range(i + 1, n):
        x = a[i] ^ a[j]
        if best is None or x < best:
            best = x
print(best)

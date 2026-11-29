import sys

# Brute force: build a new list piece by piece: the first p - 1 heights, then x, then the rest.
data = sys.stdin.read().split()
n = int(data[0])
a = data[1:1 + n]
p, x = int(data[1 + n]), data[2 + n]
b = []
for i in range(p - 1):
    b.append(a[i])
b.append(x)
for i in range(p - 1, n):
    b.append(a[i])
print(" ".join(b))

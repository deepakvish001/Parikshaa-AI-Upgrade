import sys

# Brute force: build a new list pair by pair (second value first), then copy it back.
data = sys.stdin.read().split()
n = int(data[0])
a = data[1:1 + n]
b = []
i = 0
while i < n:
    if i + 1 < n:
        b.append(a[i + 1])
        b.append(a[i])
    else:
        b.append(a[i])
    i += 2
for j in range(n):
    a[j] = b[j]
print(" ".join(a))

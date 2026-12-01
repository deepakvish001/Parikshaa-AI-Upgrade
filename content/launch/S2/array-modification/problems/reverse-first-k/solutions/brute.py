import sys

# Brute force: copy the first k values backwards into a new list, then copy them back.
data = sys.stdin.read().split()
n, k = int(data[0]), int(data[1])
a = data[2:2 + n]
b = []
i = k - 1
while i >= 0:
    b.append(a[i])
    i -= 1
for j in range(k):
    a[j] = b[j]
print(" ".join(a))

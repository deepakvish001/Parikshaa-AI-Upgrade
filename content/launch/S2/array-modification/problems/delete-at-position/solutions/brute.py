import sys

# Brute force: build a new list with every fare except the one at place p.
data = sys.stdin.read().split()
n = int(data[0])
a = data[1:1 + n]
p = int(data[1 + n])
b = []
for i in range(n):
    if i != p - 1:
        b.append(a[i])
print(" ".join(b))

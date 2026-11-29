import sys

# Brute force: build a brand new list: the last value, then the middle values, then the first value.
data = sys.stdin.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
if n == 1:
    b = a
else:
    b = [a[n - 1]]
    for i in range(1, n - 1):
        b.append(a[i])
    b.append(a[0])
print(" ".join(map(str, b)))

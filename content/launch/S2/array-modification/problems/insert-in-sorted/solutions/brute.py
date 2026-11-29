import sys

# Brute force: build a new list. First every value <= x, then x, then every value > x.
data = sys.stdin.read().split()
n, x = int(data[0]), int(data[1])
a = [int(v) for v in data[2:2 + n]]
b = []
for v in a:
    if v <= x:
        b.append(v)
pos = len(b)
b.append(x)
for v in a:
    if v > x:
        b.append(v)
print(pos + 1)
print(" ".join(map(str, b)))

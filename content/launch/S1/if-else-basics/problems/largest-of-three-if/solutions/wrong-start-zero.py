import sys

data = sys.stdin.read().split()
a, b, c = int(data[0]), int(data[1]), int(data[2])
best = 0                 # 0 is not one of the results: if all 3 are negative, 0 stays
if a > best:
    best = a
if b > best:
    best = b
if c > best:
    best = c
print(best)

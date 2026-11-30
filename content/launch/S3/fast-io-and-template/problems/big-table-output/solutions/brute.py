import sys

# Plainly correct: print every cell with print(), 1 row at a time. Python integers never overflow.
data = sys.stdin.read().split()
n, m = int(data[0]), int(data[1])
a = [int(t) for t in data[2:2 + n]]
b = [int(t) for t in data[2 + n:2 + n + m]]
for x in a:
    print(*[x * y for y in b])

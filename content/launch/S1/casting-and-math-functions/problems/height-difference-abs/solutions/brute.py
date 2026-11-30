# Counts up from 0 until one height plus the count reaches the other height.
import sys

data = sys.stdin.read().split()
a, b = int(data[0]), int(data[1])
d = 0
while a + d != b and b + d != a:
    d += 1
print(d)

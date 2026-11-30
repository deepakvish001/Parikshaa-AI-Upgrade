# The literal way: Python integers never overflow, so just multiply until the power is above L.
import sys

data = sys.stdin.read().split()
a, L = int(data[0]), int(data[1])
k = 1
p = a
while p <= L:
    p = p * a
    k = k + 1
print(k)

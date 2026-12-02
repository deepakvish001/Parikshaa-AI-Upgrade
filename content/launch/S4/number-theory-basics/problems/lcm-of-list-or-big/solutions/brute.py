import sys
from math import lcm

# Plainly correct: Python integers never overflow, so take the lcm of everything, then compare.
data = sys.stdin.read().split()
n = int(data[0])
v = 1
for t in data[1:1 + n]:
    v = lcm(v, int(t))
print("BIG" if v > 10**18 else v)

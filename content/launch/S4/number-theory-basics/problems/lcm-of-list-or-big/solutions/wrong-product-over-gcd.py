import sys
from math import gcd

# Mistake: "lcm = product / gcd" is true for 2 numbers only. For 3 or more it divides by the gcd
# of the whole list, which is too small a correction (4, 6, 10 gives 240 / 2 = 120, not 60).
data = sys.stdin.buffer.read().split()
n = int(data[0])
prod, g = 1, 0
for t in data[1:1 + n]:
    x = int(t)
    prod *= x
    g = gcd(g, x)
v = prod // g
print("BIG" if v > 10**18 else v)

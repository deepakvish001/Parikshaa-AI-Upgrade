import sys
from math import gcd

# Mistake: takes the gcd of the values themselves. That is the largest d with remainder 0 for all,
# not the largest d with the same remainder for all.
data = sys.stdin.buffer.read().split()
n = int(data[0])
g = 0
for x in data[1:1 + n]:
    g = gcd(g, int(x))
if n == 1 or len(set(data[1:1 + n])) == 1:
    print(-1)
else:
    print(g)

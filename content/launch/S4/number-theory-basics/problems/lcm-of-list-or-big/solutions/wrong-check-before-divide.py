import sys
from math import gcd

# Mistake: the overflow check looks at cur * x, before dividing by the gcd. When x shares a big
# factor with cur, cur * x is far above 10^18 while the lcm cur * (x / g) still fits, so it
# prints BIG too early.
data = sys.stdin.buffer.read().split()
n = int(data[0])
LIMIT = 10**18
cur, big = 1, False
for t in data[1:1 + n]:
    x = int(t)
    if cur * x > LIMIT:
        big = True
        break
    cur = cur * x // gcd(cur, x)
print("BIG" if big else cur)

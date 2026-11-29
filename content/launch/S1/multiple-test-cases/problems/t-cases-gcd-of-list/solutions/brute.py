# Uses Python's own math.gcd on the whole case, starting from 0 (gcd(0, x) = x), instead of writing Euclid by hand.
import math
import sys

data = sys.stdin.read().split()
t = int(data[0])
pos = 1
for _ in range(t):
    n = int(data[pos])
    vals = [int(v) for v in data[pos + 1:pos + 1 + n]]
    pos += 1 + n
    g = 0
    for v in vals:
        g = math.gcd(g, v)
    print(g)

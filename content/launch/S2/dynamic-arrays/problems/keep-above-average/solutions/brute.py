import sys
from fractions import Fraction

# Brute force: compute the exact average as a fraction and compare every value with it.
data = sys.stdin.read().split()
n = int(data[0])
v = [int(t) for t in data[1:1 + n]]
avg = Fraction(sum(v), n)
above = [x for x in v if x > avg]
print(len(above))
print(" ".join(map(str, above)))

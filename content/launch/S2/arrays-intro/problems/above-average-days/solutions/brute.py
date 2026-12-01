import sys
from fractions import Fraction

# Brute force: compute the exact average as a fraction (no rounding at all)
# and compare every day with it.
data = sys.stdin.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
average = Fraction(sum(a), n)
print(sum(1 for v in a if v >= average))

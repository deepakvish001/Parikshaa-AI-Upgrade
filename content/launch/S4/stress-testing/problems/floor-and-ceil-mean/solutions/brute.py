import math
import sys
from fractions import Fraction

# Plainly correct: the mean as an exact fraction, then Python's exact floor and ceil of it.
data = sys.stdin.read().split()
n = int(data[0])
mean = Fraction(sum(int(t) for t in data[1:1 + n]), n)
print(math.floor(mean), math.ceil(mean))

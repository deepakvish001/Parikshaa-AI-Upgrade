# Uses the definition: the exact number of hours m / 60 as a fraction, plus one half, rounded down.
# Fraction keeps everything exact, so 2.5 hours is exactly 5/2 and goes up to 3.
import math
import sys
from fractions import Fraction

data = sys.stdin.read().split()
m = int(data[0])
print(math.floor(Fraction(m, 60) + Fraction(1, 2)))

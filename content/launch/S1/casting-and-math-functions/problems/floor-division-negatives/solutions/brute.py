# Uses the definition directly: the exact fraction a / b, then the floor of it.
# Fraction keeps a / b exact, with no decimals, and math.floor always rounds down.
import math
import sys
from fractions import Fraction

data = sys.stdin.read().split()
a, b = int(data[0]), int(data[1])
print(math.floor(Fraction(a, b)))

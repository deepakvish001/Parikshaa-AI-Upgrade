# Uses the definition: the exact fractions W / s and H / s, each rounded up with math.ceil,
# then multiplied. Fraction keeps them exact, and Python ints never overflow.
import math
import sys
from fractions import Fraction

data = sys.stdin.read().split()
W, H, s = int(data[0]), int(data[1]), int(data[2])
print(math.ceil(Fraction(W, s)) * math.ceil(Fraction(H, s)))

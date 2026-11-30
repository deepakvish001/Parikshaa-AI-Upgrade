# Follows the definition with exact fractions: the quotient is the exact a/b cut toward zero,
# and the remainder is a - b * quotient.
import math
import sys
from fractions import Fraction

data = sys.stdin.read().split()
a, op, b = int(data[0]), data[1], int(data[2])
if op == "+":
    print(a + b)
elif op == "-":
    print(a - b)
elif op == "*":
    print(a * b)
elif b == 0:
    print("ERROR")
else:
    q = math.trunc(Fraction(a, b))
    print(q if op == "/" else a - b * q)

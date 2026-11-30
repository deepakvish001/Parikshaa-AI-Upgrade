# Builds both prices as exact fractions (Python reduces each one first) and compares them.
import sys
from fractions import Fraction

data = sys.stdin.read().split()
a, b, c, d = int(data[0]), int(data[1]), int(data[2]), int(data[3])
x = Fraction(a, b)
y = Fraction(c, d)
if x > y:
    print("FIRST")
else:
    if y > x:
        print("SECOND")
    else:
        print("EQUAL")

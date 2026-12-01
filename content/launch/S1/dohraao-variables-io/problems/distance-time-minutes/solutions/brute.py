# Works with an exact fraction: the time is 60 * d / s minutes. Round it the school way
# (a half goes up) by adding 1/2 and taking the whole part. Slower and more literal than the formula.
import sys
from fractions import Fraction

data = sys.stdin.read().split()
d, s = int(data[0]), int(data[1])
exact = Fraction(60 * d, s)
whole = exact.numerator // exact.denominator
if exact - whole >= Fraction(1, 2):
    whole += 1
print(whole)

# Works out the exact attendance as a fraction (no rounding at all) and compares it
# with the 2 limits, 75/100 and 60/100, just as the rule is written in words.
import sys
from fractions import Fraction

data = sys.stdin.read().split()
a, t, f = int(data[0]), int(data[1]), int(data[2])
share = Fraction(a, t)
allowed = False
if share >= Fraction(75, 100):
    allowed = True
if f == 1:
    if share >= Fraction(60, 100):
        allowed = True
print("ALLOWED" if allowed else "DETAINED")

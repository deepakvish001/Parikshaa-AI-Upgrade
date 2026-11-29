# Adds the interest year by year as an exact fraction (P * r / 100 rupees each year),
# and cuts the paise only at the very end, like the bank's yearly passbook.
import sys
from fractions import Fraction

data = sys.stdin.read().split()
P, r, t = int(data[0]), int(data[1]), int(data[2])
earned = Fraction(0)
for year in range(t):
    earned += Fraction(P * r, 100)
interest = earned.numerator // earned.denominator
print(interest)
print(P + interest)

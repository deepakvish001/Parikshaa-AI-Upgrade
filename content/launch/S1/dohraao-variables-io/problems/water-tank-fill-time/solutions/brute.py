# Keeps the exact time C / (a - b) as a fraction and rounds it up with math.ceil,
# then turns the minutes into hours and minutes with divmod. A different, more literal way.
import math
import sys
from fractions import Fraction

data = sys.stdin.read().split()
C, a, b = int(data[0]), int(data[1]), int(data[2])
exact = Fraction(C, a - b)
T = math.ceil(exact)
hours, minutes = divmod(T, 60)
print(T)
print(str(hours) + ":" + str(minutes).rjust(2, "0"))

# A more literal way: really find the 2 roots with the formula (-b +- sqrt(D)) / (2a), using complex numbers,
# and look at them. A root with an imaginary part is not real; 2 equal roots count as 1.
import cmath
import sys

data = sys.stdin.read().split()
a, b, c = int(data[0]), int(data[1]), int(data[2])
s = cmath.sqrt(b * b - 4 * a * c)
r1 = (-b + s) / (2 * a)
r2 = (-b - s) / (2 * a)
if r1.imag != 0 or r2.imag != 0:
    print("NONE")
elif r1 == r2:
    print("ONE")
else:
    print("TWO")

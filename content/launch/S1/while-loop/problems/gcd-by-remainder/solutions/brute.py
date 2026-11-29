# Asks Python's own library: math.gcd gives the greatest common divisor directly.
import math
import sys

data = sys.stdin.read().split()
print(math.gcd(int(data[0]), int(data[1])))

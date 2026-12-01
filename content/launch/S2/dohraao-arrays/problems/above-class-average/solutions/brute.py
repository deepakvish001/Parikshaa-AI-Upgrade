import sys
from fractions import Fraction

# Brute force: compute the exact average as a fraction and compare every student with it.
data = sys.stdin.read().split()
n = int(data[0])
names = data[1:1 + 2 * n:2]
marks = [int(x) for x in data[2:2 + 2 * n:2]]
avg = Fraction(sum(marks), n)
above = [names[i] for i in range(n) if marks[i] > avg]
print(" ".join(above) if above else "NONE")

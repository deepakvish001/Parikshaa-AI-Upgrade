import sys
from fractions import Fraction

# Plainly correct: turn every price into an exact Fraction and try every pair i < j.
data = sys.stdin.read().split()
n = int(data[0])
target = Fraction(data[1])
p = [Fraction(s) for s in data[2:2 + n]]
count = 0
for i in range(n):
    for j in range(i + 1, n):
        if p[i] + p[j] == target:
            count += 1
print(count)

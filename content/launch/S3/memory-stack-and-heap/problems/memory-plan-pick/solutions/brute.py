import sys
from fractions import Fraction
from math import ceil

# Plainly correct: the size of each plan in MB as an exact fraction, compared with M.
data = sys.stdin.read().split()
t = int(data[0])
lines = []
for q in range(t):
    n, m = int(data[1 + 2 * q]), int(data[2 + 2 * q])
    sizes = [("INT", 4 * n), ("BYTE", n), ("BIT", ceil(Fraction(n, 8)))]
    answer = "NONE"
    for name, size in sizes:
        if Fraction(size, 1024 * 1024) <= m:
            answer = name
            break
    lines.append(answer)
print("\n".join(lines))

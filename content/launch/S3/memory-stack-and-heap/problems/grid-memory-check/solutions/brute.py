import sys

# Plainly correct: count the megabytes as an exact fraction. Python integers never overflow.
from fractions import Fraction

data = sys.stdin.read().split()
t = int(data[0])
sizes = {"char": 1, "int": 4, "long": 8, "double": 8}
lines = []
for q in range(t):
    r, c, name = int(data[1 + 3 * q]), int(data[2 + 3 * q]), data[3 + 3 * q]
    need = r * c * sizes[name]
    megabytes = Fraction(need, 1024 * 1024)
    lines.append(f"{need} {'FITS' if megabytes <= 256 else 'TOO-BIG'}")
print("\n".join(lines))

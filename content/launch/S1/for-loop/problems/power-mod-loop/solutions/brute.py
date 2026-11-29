# Builds the whole power a^b as one exact big number (Python has no size limit),
# and only then takes the remainder. Slow and memory-hungry for big b, but very literal.
import sys

data = sys.stdin.read().split()
a, b = int(data[0]), int(data[1])
print(a ** b % 1000000007)

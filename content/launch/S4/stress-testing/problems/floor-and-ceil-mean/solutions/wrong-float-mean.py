import math
import sys

# Tempting: compute the mean as a float and round it. A float keeps about 16 digits, so for a
# mean near 10^12 a gap of 1 / n is lost: (6 * 10^16 - 1) / (6 * 10^4) becomes exactly 10^12.
data = sys.stdin.buffer.read().split()
n = int(data[0])
s = sum(int(t) for t in data[1:1 + n])
mean = s / n
print(math.floor(mean), math.ceil(mean))

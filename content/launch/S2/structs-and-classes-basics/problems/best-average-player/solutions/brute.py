import sys
from fractions import Fraction

# Brute force: keep every average as an exact Fraction, take the max (max() returns the first
# of equal values), and round with Fraction arithmetic.
data = sys.stdin.read().split()
n = int(data[0])
names, avgs = [], []
pos = 1
for _ in range(n):
    k = int(data[pos + 1])
    names.append(data[pos])
    avgs.append(Fraction(sum(int(x) for x in data[pos + 2: pos + 2 + k]), k))
    pos += 2 + k
top = max(avgs)
b = avgs.index(top)
h = int(top * 100 + Fraction(1, 2))
print(names[b], f"{h // 100}.{h % 100:02d}")

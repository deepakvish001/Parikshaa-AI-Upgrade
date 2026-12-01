import sys
from fractions import Fraction

# Brute force: do every push, add its real cost, and keep the largest total / pushes as an exact fraction.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for q in range(t):
    n, c, f = int(data[1 + 3 * q]), int(data[2 + 3 * q]), int(data[3 + 3 * q])
    cap, size, total, best = c, 0, 0, Fraction(1)
    for i in range(1, n + 1):
        cost = 1
        if size == cap:
            cost += size
            cap *= f
        size += 1
        total += cost
        if Fraction(total, i) > best:
            best = Fraction(total, i)
    out.append("%d/%d" % (best.numerator, best.denominator))
print("\n".join(out))

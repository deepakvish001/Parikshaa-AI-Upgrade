import sys

# Brute force check: the library abs() of the difference, no helper function.
# (Walking from one marker to the other one km at a time is also correct, but a gap of
# 4 * 10^9 km would loop four billion times, so it cannot run on these tests.)
data = sys.stdin.read().split()
t = int(data[0])
out = []
for k in range(t):
    x, y = int(data[1 + 2 * k]), int(data[2 + 2 * k])
    out.append(str(abs(x - y)))
print("\n".join(out))

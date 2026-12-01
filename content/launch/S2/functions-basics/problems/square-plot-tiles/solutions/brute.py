import sys

# Brute force: no helper function, just the area of each plot written out inline.
# (Counting tiles row by row, adding a to a total a times, is also correct, but with
# sides up to 10^9 it would loop a billion times, so it cannot run on these tests.)
data = sys.stdin.read().split()
t = int(data[0])
out = []
for k in range(t):
    a, b = int(data[1 + 2 * k]), int(data[2 + 2 * k])
    out.append(str(a * a + b * b))
print("\n".join(out))

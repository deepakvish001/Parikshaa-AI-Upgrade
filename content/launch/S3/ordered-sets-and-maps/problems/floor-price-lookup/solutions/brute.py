import sys

# Plainly correct, O(n * q): for each budget, look at every price and keep the largest one
# that fits.
data = sys.stdin.read().split()
n, q = int(data[0]), int(data[1])
a = [int(t) for t in data[2:2 + n]]
lines = []
for j in range(q):
    b = int(data[2 + n + j])
    best = None
    for x in a:
        if x <= b and (best is None or x > best):
            best = x
    lines.append("NONE" if best is None else str(best))
print("\n".join(lines))

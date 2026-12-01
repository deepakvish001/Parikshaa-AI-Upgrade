import sys

# Plainly correct: walk through the powers of two 1, 2, 4, 8, ... until one is at least x.
# If it equals x, x is a power of two; otherwise it is the smallest power above x.
data = sys.stdin.read().split()
q = int(data[0])
out = []
for t in range(q):
    x = int(data[1 + t])
    p = 1
    while p < x:
        p *= 2
    out.append("YES" if p == x else str(p))
print("\n".join(out))

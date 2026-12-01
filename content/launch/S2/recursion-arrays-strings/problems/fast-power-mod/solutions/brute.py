import sys

# Brute force for the small tests: Python's built-in three-argument pow, which is itself a fast power.
# (A real brute force would multiply e times; that cannot finish for e = 10^18.)
data = sys.stdin.read().split()
t = int(data[0])
out = []
for k in range(t):
    b, e, m = int(data[1 + 3 * k]), int(data[2 + 3 * k]), int(data[3 + 3 * k])
    out.append(str(pow(b, e, m)))
print("\n".join(out))

import sys

# The simplest correct idea: Python integers have no size limit, so a * b is exact.
data = sys.stdin.read().split()
q = int(data[0])
out = []
for i in range(q):
    a, b, m = int(data[1 + 3 * i]), int(data[2 + 3 * i]), int(data[3 + 3 * i])
    out.append(str(a * b % m))
print("\n".join(out))

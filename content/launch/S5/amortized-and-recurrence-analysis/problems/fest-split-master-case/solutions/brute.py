import sys

# Brute force: Python integers have no size limit, so build b^d exactly and compare.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for q in range(t):
    a, b, d = int(data[1 + 3 * q]), int(data[2 + 3 * q]), int(data[3 + 3 * q])
    p = b ** d
    out.append("ROOT" if a < p else ("EVEN" if a == p else "LEAVES"))
print("\n".join(out))

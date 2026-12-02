import sys

# Mistake: walks the bits with "while a > 0", so it stops when the old code runs out of 1s. When the new
# code b is longer, its upper bits are never compared.
data = sys.stdin.read().split()
q = int(data[0])
out = []
for k in range(q):
    a, b = int(data[1 + 2 * k]), int(data[2 + 2 * k])
    d, j, i = 0, -1, 0
    while a > 0:
        if (a & 1) != (b & 1):
            d += 1
            if j == -1:
                j = i
        a >>= 1
        b >>= 1
        i += 1
    out.append(f"{d} {j}")
print("\n".join(out))

import sys

# Mistake: scans from the top bulb down and stops at the first lit one, which is the highest lit
# bulb, not the lowest. It is right only when exactly 1 bulb is lit.
data = sys.stdin.read().split()
q = int(data[0])
out = []
for k in range(1, q + 1):
    x = int(data[k])
    for i in range(62, -1, -1):
        if (x >> i) & 1:
            out.append(f"{1 << i} {i}")
            break
print("\n".join(out))

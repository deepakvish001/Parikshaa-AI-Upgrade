import sys

# Plainly correct: for each of the 16 seat pairs, read bit 2k and bit 2k + 1 of x and write them
# back the other way round into a fresh number y.
data = sys.stdin.read().split()
q = int(data[0])
lines = []
for t in range(1, q + 1):
    x = int(data[t])
    y = 0
    for k in range(16):
        low = (x >> (2 * k)) & 1
        high = (x >> (2 * k + 1)) & 1
        y += high * 2 ** (2 * k) + low * 2 ** (2 * k + 1)
    lines.append(str(y))
print("\n".join(lines))

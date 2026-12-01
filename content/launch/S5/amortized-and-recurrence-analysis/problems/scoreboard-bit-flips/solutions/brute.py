import sys

# Brute force: do every increment. Going from x to x + 1 flips the trailing 1-bits of x to 0
# and the next 0-bit to 1.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for q in range(t):
    a, b = int(data[1 + 2 * q]), int(data[2 + 2 * q])
    flips = 0
    for x in range(a, b):
        ones = 0
        while (x >> ones) & 1:
            ones += 1
        flips += ones + 1
    out.append(str(flips))
print("\n".join(out))

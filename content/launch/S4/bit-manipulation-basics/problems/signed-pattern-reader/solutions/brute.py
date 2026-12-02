import sys

# Straight from the definition: list the w bits of u (bit 0 first), then add up their weights.
# Bit i is worth 2^i, except the top bit w - 1, which is worth -2^(w - 1) in two's complement.
# For ~u, every bit b becomes 1 - b and is read back with the plain weights 2^i.
data = sys.stdin.read().split()
q = int(data[0])
lines = []
for t in range(q):
    w, u = int(data[1 + 2 * t]), int(data[2 + 2 * t])
    bits = []
    x = u
    for i in range(w):
        bits.append(x % 2)
        x //= 2
    s = 0
    for i in range(w):
        weight = 2 ** i
        if i == w - 1:
            weight = -weight
        s += bits[i] * weight
    v = 0
    for i in range(w):
        v += (1 - bits[i]) * 2 ** i
    lines.append(f"{s} {v}")
print("\n".join(lines))

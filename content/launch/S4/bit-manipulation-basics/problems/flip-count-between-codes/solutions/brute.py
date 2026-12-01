import sys

# Plainly correct: compare the 2 codes bit by bit, from bit 0 to bit 62.
data = sys.stdin.read().split()
q = int(data[0])
out = []
for k in range(q):
    a, b = int(data[1 + 2 * k]), int(data[2 + 2 * k])
    d, j = 0, -1
    for i in range(63):
        if (a >> i) & 1 != (b >> i) & 1:
            d += 1
            if j == -1:
                j = i
    out.append(f"{d} {j}")
print("\n".join(out))

import sys

# Plainly correct, the long way: keep the 63 bits as a list of 0s and 1s (bits[i] is bit i),
# change one entry per operation, and rebuild the number by adding 2^i for every 1.
data = sys.stdin.read().split()
x, q = int(data[0]), int(data[1])
bits = [(x // 2 ** i) % 2 for i in range(63)]
out = []
for t in range(q):
    op, i = data[2 + 2 * t], int(data[3 + 2 * t])
    if op == "set":
        bits[i] = 1
    elif op == "clear":
        bits[i] = 0
    else:
        bits[i] = 1 - bits[i]
    out.append(str(sum(2 ** b for b in range(63) if bits[b] == 1)))
print("\n".join(out))

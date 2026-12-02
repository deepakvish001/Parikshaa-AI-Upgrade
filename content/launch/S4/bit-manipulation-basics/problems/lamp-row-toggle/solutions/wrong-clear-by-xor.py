import sys

# Mistake: "clear" is done with x ^ (1 << i). That only turns the lamp off when it is on; when
# lamp i is already off, XOR turns it ON. Clearing needs x & ~(1 << i).
data = sys.stdin.buffer.read().split()
x, q = int(data[0]), int(data[1])
out = []
for t in range(q):
    op, i = data[2 + 2 * t], int(data[3 + 2 * t])
    if op == b"set":
        x |= 1 << i
    else:
        x ^= 1 << i
    out.append(str(x))
sys.stdout.write("\n".join(out) + "\n")

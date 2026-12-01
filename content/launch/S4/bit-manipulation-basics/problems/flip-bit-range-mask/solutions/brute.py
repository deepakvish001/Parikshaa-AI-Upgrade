import sys

# Plainly correct: flip the bits l, l + 1, ..., r one at a time.
data = sys.stdin.read().split()
q = int(data[0])
out = []
for k in range(q):
    x, l, r = int(data[1 + 3 * k]), int(data[2 + 3 * k]), int(data[3 + 3 * k])
    for i in range(l, r + 1):
        x ^= 1 << i
    out.append(str(x))
print("\n".join(out))

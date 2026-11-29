import sys

# Brute force: a loop that adds a, b times.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for q in range(t):
    a, b = int(data[1 + 2 * q]), int(data[2 + 2 * q])
    total = 0
    for _ in range(b):
        total += a
    out.append(str(total))
print("\n".join(out))

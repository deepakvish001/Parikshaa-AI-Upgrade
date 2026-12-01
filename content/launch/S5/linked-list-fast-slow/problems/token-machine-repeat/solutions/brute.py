import sys

# Brute force: remember the press at which each token first appeared (a dictionary).
data = sys.stdin.read().split()
t = int(data[0])
out = []
for q in range(t):
    m, c, x = int(data[1 + 3 * q]), int(data[2 + 3 * q]), int(data[3 + 3 * q])
    first = {}
    press = 0
    while x not in first:
        first[x] = press
        press += 1
        x = (x * x + c) % m
    out.append(f"{press} {press - first[x]}")
print("\n".join(out))

import sys
from itertools import permutations

# Brute force: try every order of the orders, run both stations, keep the earliest finish.
# n! orders: fine for the small tests (n <= 8), hopeless for big ones.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n = int(data[pos])
    pos += 1
    orders = []
    for _ in range(n):
        orders.append((int(data[pos]), int(data[pos + 1])))
        pos += 2
    best = None
    for perm in permutations(orders):
        printer = 0
        packer = 0
        for a, b in perm:
            printer += a
            packer = max(packer, printer) + b
        if best is None or packer < best:
            best = packer
    out.append(str(best))
print("\n".join(out))

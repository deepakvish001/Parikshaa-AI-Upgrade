import sys
from itertools import permutations

# Correct but slow: tries every order of the T-shirt orders. n! orders: already 3628800 for
# 10 orders, and the anti tests have tens of thousands of orders.
data = sys.stdin.buffer.read().split()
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
sys.stdout.write("\n".join(out) + "\n")

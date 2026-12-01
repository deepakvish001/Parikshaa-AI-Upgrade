import sys

# Brute force: keep the friends still in the circle in a Python list, in seat order, and
# the index of the friend who says 1. The k-th friend is at (start + k - 1) % len;
# remove them, and the next round starts at the same index (the friend who moved into it).
data = sys.stdin.read().split()
n = int(data[0])
chits = [int(x) for x in data[1:1 + n]]
alive = list(range(1, n + 1))
start = 0
order = []
for k in chits:
    idx = (start + k - 1) % len(alive)
    order.append(alive.pop(idx))
    start = idx % len(alive) if alive else 0
print(" ".join(map(str, order)))

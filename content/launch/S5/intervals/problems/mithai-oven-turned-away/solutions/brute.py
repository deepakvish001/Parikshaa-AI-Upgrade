import sys

# Brute force: go through the orders by start time (equal starts in register order). For each order,
# count the accepted orders that are still baking at its start minute l. If fewer than k, accept it.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n, k = int(data[pos]), int(data[pos + 1])
    pos += 2
    orders = []
    for i in range(n):
        orders.append((int(data[pos]), int(data[pos + 1]), i))
        pos += 2
    orders.sort(key=lambda o: (o[0], o[2]))
    accepted = []
    away = 0
    for l, r, _ in orders:
        baking = sum(1 for a, b in accepted if a <= l < b)
        if baking < k:
            accepted.append((l, r))
        else:
            away += 1
    out.append(str(away))
print("\n".join(out))

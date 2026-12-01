import sys

# Correct but too slow: keeps the free-from minute of every oven in a plain list and scans all k ovens
# for every order. With k around 2.5 * 10^4 and 5 * 10^4 orders that is about 10^9 steps.
data = sys.stdin.buffer.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n, k = int(data[pos]), int(data[pos + 1])
    pos += 2
    orders = []
    for _ in range(n):
        orders.append((int(data[pos]), int(data[pos + 1])))
        pos += 2
    orders.sort(key=lambda o: o[0])
    free_at = [0] * k
    away = 0
    for l, r in orders:
        placed = False
        for j in range(k):
            if free_at[j] <= l:
                free_at[j] = r
                placed = True
                break
        if not placed:
            away += 1
    out.append(str(away))
print("\n".join(out))

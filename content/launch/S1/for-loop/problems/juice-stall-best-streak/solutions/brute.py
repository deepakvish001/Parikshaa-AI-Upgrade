# Tries every block: every start day, and for it every end day, adding as it goes.
# It keeps the largest sum. About n * n / 2 additions.
import sys

data = sys.stdin.read().split()
n = int(data[0])
a = [int(v) for v in data[1:n + 1]]
best = None
for s in range(n):
    total = 0
    for e in range(s, n):
        total += a[e]
        if best is None or total > best:
            best = total
print(best)

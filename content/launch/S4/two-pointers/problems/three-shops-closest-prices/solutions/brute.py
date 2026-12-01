import sys

# Plainly correct: try every triple and keep the smallest (gap, total, price 1, price 2, price 3).
data = sys.stdin.read().split()
n, m, p = int(data[0]), int(data[1]), int(data[2])
a = [int(x) for x in data[3:3 + n]]
b = [int(x) for x in data[3 + n:3 + n + m]]
c = [int(x) for x in data[3 + n + m:3 + n + m + p]]
best = None
for x in a:
    for y in b:
        for z in c:
            key = (max(x, y, z) - min(x, y, z), x + y + z, x, y, z)
            if best is None or key < best:
                best = key
print(best[0])
print(best[2], best[3], best[4])

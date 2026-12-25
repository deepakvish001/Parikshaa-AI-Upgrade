import sys

data = sys.stdin.read().split()
n = int(data[0])
p = [tuple(int(v) for v in data[1 + 3 * i:4 + 3 * i]) for i in range(n)]
big = 10 ** 14
best = None
for x, y, _ in p:
    for a, b in ((y, -x), (-y, x)):
        for u, v in ((a, b), (a * big - b, b * big + a)):
            total = sum(w for s, t, w in p if s * u + t * v > 0)
            if best is None or total > best:
                best = total
print(best)

import sys

# Wrong (too slow): tries every house as the meeting point and sums the walk for each one.
# That is n * n = 1.6 * 10^9 steps for n = 40000: far past the time limit in Python.
data = sys.stdin.buffer.read().split()
n = int(data[0])
xs = [int(data[1 + 2 * i]) for i in range(n)]
ws = [int(data[2 + 2 * i]) for i in range(n)]
best = None
for p in xs:
    total = 0
    for i in range(n):
        total += ws[i] * abs(xs[i] - p)
    if best is None or (total, p) < best:
        best = (total, p)
print(best[1], best[0])

import sys

data = sys.stdin.read().split()
n, T, D = int(data[0]), int(data[1]), int(data[2])
shifts = [(int(data[3 + 2 * i]), int(data[4 + 2 * i])) for i in range(n)]
cov = [False] * T
for a, b in shifts:
    for t in range(a, b):
        cov[t] = True
best = 0
for x in range(0, T - D + 1):
    best = max(best, sum(1 for t in range(T) if cov[t] or x <= t < x + D))
print(best)

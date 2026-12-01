# The simplest idea: for every window, scan its k hours and keep the first highest one. O(n * k).
import sys

data = sys.stdin.read().split()
n, k = int(data[0]), int(data[1])
u = [int(v) for v in data[2:2 + n]]
seen = set()
for j in range(n - k + 1):
    best = j
    for i in range(j, j + k):
        if u[i] > u[best]:
            best = i
    seen.add(best + 1)
hours = sorted(seen)
print(len(hours))
print(" ".join(map(str, hours)))

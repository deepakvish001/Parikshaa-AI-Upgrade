# Tries every possible number of packs k = 0, 1, ..., n // 3; the other n - 3k pens are singles.
# Keeps the cheapest. It is O(n) per case, so it is only run on small n.
import sys

data = sys.stdin.read().split()
t = int(data[0])
for i in range(t):
    n, a, b = int(data[1 + 3 * i]), int(data[2 + 3 * i]), int(data[3 + 3 * i])
    best = n * a
    for k in range(n // 3 + 1):
        best = min(best, k * b + (n - 3 * k) * a)
    print(best)

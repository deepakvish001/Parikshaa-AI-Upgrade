import sys

data = sys.stdin.read().split()
n, budget = int(data[0]), int(data[1])
h = [int(v) for v in data[2:2 + n]]
best_len, best_start = 0, 0
for l in range(n):
    for r in range(l, n):
        if max(h[l:r + 1]) * (r - l + 1) <= budget and r - l + 1 > best_len:
            best_len, best_start = r - l + 1, l + 1
print(best_len, best_start)

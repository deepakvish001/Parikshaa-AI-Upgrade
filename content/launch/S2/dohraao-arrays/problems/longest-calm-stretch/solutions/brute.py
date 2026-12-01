import sys

# Brute force: try every box as the start of a stretch and walk forward while each step is calm.
data = sys.stdin.read().split()
n, d = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]
best = 0
for start in range(n):
    end = start
    while end + 1 < n and abs(a[end + 1] - a[end]) <= d:
        end += 1
    best = max(best, end - start + 1)
print(best)

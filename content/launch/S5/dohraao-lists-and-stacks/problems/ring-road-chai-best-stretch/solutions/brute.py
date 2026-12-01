import sys

# Brute force: try every start stop and every length 1..k, adding one stop at a time.
data = sys.stdin.read().split()
n, k = int(data[0]), int(data[1])
a = [int(v) for v in data[2:2 + n]]
best = None
for start in range(n):
    total = 0
    for length in range(1, k + 1):
        total += a[(start + length - 1) % n]
        if best is None or total > best:
            best = total
print(best)

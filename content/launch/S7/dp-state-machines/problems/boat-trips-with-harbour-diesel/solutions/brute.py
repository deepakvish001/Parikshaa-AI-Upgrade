import sys


data = list(map(int, sys.stdin.read().split()))
n, diesel, catch = data[0], data[1], data[2:]
best = 0
for mask in range(1 << n):
    total, was = 0, False
    for i in range(n):
        out = bool(mask >> i & 1)
        if out:
            total += catch[i] - (0 if was else diesel)
        was = out
    best = max(best, total)
print(best)

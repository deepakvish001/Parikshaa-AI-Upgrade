import sys


data = iter(map(int, sys.stdin.read().split()))
n = next(data)
k = next(data)
run = 0
best = 0
for _ in range(n):
    baskets = next(data)
    run = run + 1 if baskets >= k else run  # viz: day
    if run > best:
        best = run
print(best)

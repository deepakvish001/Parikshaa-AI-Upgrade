import sys


data = iter(map(int, sys.stdin.read().split()))
n = next(data)
before = next(data)
count = 0
for _ in range(n - 1):
    today = next(data)
    if today >= before:  # viz: cmp
        count += 1
    before = today
print(count)

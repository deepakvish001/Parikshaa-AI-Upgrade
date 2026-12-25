import sys


data = iter(map(int, sys.stdin.read().split()))
n = next(data)
T = next(data)
used = 0
done = 0
for _ in range(n):
    a = next(data)
    if used + a > T:  # viz: act
        continue
    used += a
    done += 1
print(done)

import sys


data = list(map(int, sys.stdin.read().split()))
n = data[0]
t, l, r = data[1::3], data[2::3], data[3::3]
base = sum(t)
sl, sr = sum(l), sum(r)
best = None
for s in range(n):
    clockwise = sl - l[s] + r[(s - 1) % n]
    other = sr - r[s] + l[(s + 1) % n]
    here = min(clockwise, other)
    if best is None or here < best:
        best = here
print(base + best)

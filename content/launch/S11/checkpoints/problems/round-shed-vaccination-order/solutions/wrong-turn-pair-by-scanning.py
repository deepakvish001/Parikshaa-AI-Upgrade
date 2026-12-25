import sys


data = list(map(int, sys.stdin.read().split()))
n = data[0]
t, l, r = data[1::3], data[2::3], data[3::3]
a = [l[(i + 1) % n] for i in range(n)]
b = r
low = [min(a[i], b[i]) for i in range(n)]
everything = sum(low)
best = None
for i in range(n):
    for j in range(n):
        if i != j:
            here = everything - low[i] - low[j] + a[i] + b[j]
            if best is None or here < best:
                best = here
print(sum(t) + best)

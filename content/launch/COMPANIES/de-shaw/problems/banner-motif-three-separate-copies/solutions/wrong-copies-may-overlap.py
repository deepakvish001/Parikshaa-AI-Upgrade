import sys


s = sys.stdin.read().split()[0]
n = len(s)
z = [0] * n
left = right = 0
for i in range(1, n):
    k = 0
    if i < right:
        k = min(right - i, z[i - left])
    while i + k < n and s[k] == s[i + k]:
        k += 1
    z[i] = k
    if i + k > right:
        left, right = i, i + k
best = [0] * (n + 1)
for i in range(1, n):
    best[i] = max(best[i - 1], z[i])
for size in range(n - 2, 0, -1):
    if z[n - size] == size and best[n - size - 1] >= size:
        start = next(i for i in range(1, n) if z[i] >= size)
        print(size, start + 1)
        break
else:
    print(0, 0)

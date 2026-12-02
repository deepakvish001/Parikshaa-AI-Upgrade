import sys

# Plainly correct: try every front count x and every back count y with x + y <= n,
# and keep the largest total where both teams unload the same amount.
data = sys.stdin.read().split()
n = int(data[0])
a = [int(v) for v in data[1:1 + n]]
pre = [0] * (n + 1)
for i in range(n):
    pre[i + 1] = pre[i] + a[i]
suf = [0] * (n + 1)
for j in range(n):
    suf[j + 1] = suf[j] + a[n - 1 - j]
best = 0
for x in range(n + 1):
    for y in range(n - x + 1):
        if pre[x] == suf[y]:
            best = max(best, pre[x])
print(best)

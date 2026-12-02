import sys

# Mistake: finds the right gcd, but pairs the first multiple with the LAST multiple instead of the
# second one, so with 3 or more multiples it prints a j that is too large.
data = sys.stdin.buffer.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
M = max(a)
cnt = [0] * (M + 1)
for v in a:
    cnt[v] += 1
best = 1
for d in range(M, 0, -1):
    if sum(cnt[d::d]) >= 2:
        best = d
        break
idx = [i + 1 for i in range(n) if a[i] % best == 0]
print(best, idx[0], idx[-1])

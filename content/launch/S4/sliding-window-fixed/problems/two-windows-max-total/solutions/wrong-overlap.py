import sys

# Bug: lets the 2 blocks share days. The second block may start right after the first one
# (b >= a + 1 instead of b >= a + k), so a busy day can be counted in both blocks.
data = sys.stdin.buffer.read().split()
n, k = int(data[0]), int(data[1])
v = [int(x) for x in data[2:2 + n]]
w = []
cur = 0
for i in range(n):
    cur += v[i]
    if i >= k:
        cur -= v[i - k]
    if i >= k - 1:
        w.append(cur)
left_best = w[0]
ans = 0
for s in range(1, len(w)):
    ans = max(ans, left_best + w[s])
    left_best = max(left_best, w[s])
print(ans)

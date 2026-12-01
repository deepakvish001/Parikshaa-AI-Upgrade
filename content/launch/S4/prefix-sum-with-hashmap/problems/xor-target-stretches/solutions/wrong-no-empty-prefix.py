import sys

# Bug: starts the map empty instead of {0: 1}. The empty prefix (before bulb 1) is never stored,
# so every stretch that starts at bulb 1 is missed.
data = sys.stdin.buffer.read().split()
n, x = int(data[0]), int(data[1])
a = [int(v) for v in data[2:2 + n]]
seen = {}
pre = 0
ans = 0
for i in range(n):
    pre ^= a[i]
    ans += seen.get(pre ^ x, 0)
    seen[pre] = seen.get(pre, 0) + 1
print(ans)

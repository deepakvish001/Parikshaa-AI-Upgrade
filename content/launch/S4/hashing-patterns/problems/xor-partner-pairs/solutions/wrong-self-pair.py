import sys

# Bug: counts all codes first, then adds cnt[a[i] ^ x] for every i and halves the total.
# For x = 0 the partner of a code is the code itself, so every badge is also paired with itself.
data = sys.stdin.buffer.read().split()
n, x = int(data[0]), int(data[1])
a = [int(t) for t in data[2:2 + n]]
cnt = {}
for v in a:
    cnt[v] = cnt.get(v, 0) + 1
total = 0
for v in a:
    total += cnt.get(v ^ x, 0)
print(total // 2)

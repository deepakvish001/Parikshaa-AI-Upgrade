import sys

data = sys.stdin.buffer.read().split()
n, k = int(data[0]), int(data[1])
cnt = {}
for x in data[2:2 + n]:
    v = int(x)
    cnt[v] = cnt.get(v, 0) + 1
# Counts every ordered (x, k - x) match and halves it. For x = k / 2 this
# pairs each card with itself too: cnt * cnt instead of cnt * (cnt - 1).
total = 0
for v, c in cnt.items():
    total += c * cnt.get(k - v, 0)
print(total // 2)

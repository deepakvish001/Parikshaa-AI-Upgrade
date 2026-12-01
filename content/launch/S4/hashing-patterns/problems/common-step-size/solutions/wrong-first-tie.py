import sys

# Bug: on a tie it keeps the change that was seen first (strict > over the map in insertion order),
# not the smaller change.
data = sys.stdin.buffer.read().split()
n = int(data[0])
b = [int(x) for x in data[1:1 + n]]
cnt = {}
for i in range(n - 1):
    d = b[i + 1] - b[i]
    cnt[d] = cnt.get(d, 0) + 1
best, best_cnt = 0, 0
for d, c in cnt.items():
    if c > best_cnt:
        best, best_cnt = d, c
print(best, best_cnt)

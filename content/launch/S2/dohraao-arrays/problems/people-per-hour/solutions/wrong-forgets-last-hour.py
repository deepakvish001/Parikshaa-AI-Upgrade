import sys

# Wrong: uses range(s, e), which stops before e, so the leaving hour is not counted, and a visitor with
# s == e is not counted at all.
data = sys.stdin.buffer.read().split()
n = int(data[0])
cnt = [0] * 24
for k in range(n):
    s, e = int(data[1 + 2 * k]), int(data[2 + 2 * k])
    for h in range(s, e):
        cnt[h] += 1
best = 0
for h in range(1, 24):
    if cnt[h] > cnt[best]:
        best = h
print(" ".join(map(str, cnt)))
print(best)
print(sum(1 for c in cnt if c == 0))

import sys

# Brute force: for every hour, walk all visitors and count the ones inside (s <= h <= e).
data = sys.stdin.read().split()
n = int(data[0])
visits = [(int(data[1 + 2 * k]), int(data[2 + 2 * k])) for k in range(n)]
cnt = []
for h in range(24):
    inside = 0
    for s, e in visits:
        if s <= h <= e:
            inside += 1
    cnt.append(inside)
best = 0
for h in range(24):
    if cnt[h] > cnt[best]:
        best = h
print(" ".join(map(str, cnt)))
print(best)
print(sum(1 for c in cnt if c == 0))

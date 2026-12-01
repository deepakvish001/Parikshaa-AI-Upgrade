import sys

# Bug: counts the windows with AT MOST d different songs (distinct <= d) instead of exactly d.
data = sys.stdin.buffer.read().split()
n, k, d = int(data[0]), int(data[1]), int(data[2])
a = data[3:3 + n]
cnt = {}
good = 0
for i in range(n):
    cnt[a[i]] = cnt.get(a[i], 0) + 1
    if i >= k:
        y = a[i - k]
        cnt[y] -= 1
        if cnt[y] == 0:
            del cnt[y]
    if i >= k - 1 and len(cnt) <= d:
        good += 1
print(good)

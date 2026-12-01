import sys

# Mistake: accepts a window when it has at least k - 1 different numbers, as if 1 repeat were
# allowed. A window with exactly 1 pair of equal numbers is counted although it is not fair.
data = sys.stdin.buffer.read().split()
n, k = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]
cnt = {}
good = 0
for i in range(n):
    cnt[a[i]] = cnt.get(a[i], 0) + 1
    if i >= k:
        y = a[i - k]
        cnt[y] -= 1
        if cnt[y] == 0:
            del cnt[y]
    if i >= k - 1 and len(cnt) >= k - 1:
        good += 1
print(good)

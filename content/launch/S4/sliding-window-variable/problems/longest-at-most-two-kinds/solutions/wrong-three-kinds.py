import sys

# Mistake: shrinks only while the window has more than 3 types, as if each basket were one of 3.
# Windows with 3 different types are counted, so the answer comes out too long.
data = sys.stdin.buffer.read().split()
n = int(data[0])
t = data[1:1 + n]
cnt = {}
best = 0
l = 0
for r in range(n):
    cnt[t[r]] = cnt.get(t[r], 0) + 1
    while len(cnt) > 3:
        cnt[t[l]] -= 1
        if cnt[t[l]] == 0:
            del cnt[t[l]]
        l += 1
    best = max(best, r - l + 1)
print(best)

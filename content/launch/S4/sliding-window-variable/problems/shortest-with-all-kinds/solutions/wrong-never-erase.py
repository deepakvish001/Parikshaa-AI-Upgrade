import sys

# Mistake: lowers a sweet's count when its stall leaves the block but never deletes the key
# at 0. len(cnt) then still counts sweets the block no longer has, so blocks that miss a
# sweet look complete and the printed block is too short.
data = sys.stdin.buffer.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
k = len(set(a))
cnt = {}
best_len, best_l, l = n + 1, 0, 0
for r in range(n):
    x = a[r]
    cnt[x] = cnt.get(x, 0) + 1
    while len(cnt) == k and l <= r:
        if r - l + 1 < best_len:
            best_len, best_l = r - l + 1, l
        cnt[a[l]] -= 1
        l += 1
print(best_l + 1, best_l + best_len)

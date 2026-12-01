import sys

# Wrong: forgets the "no window" case and prints the starting value n + 1 when the whole row
# has fewer than k crops, instead of -1.
data = sys.stdin.buffer.read().split()
n, k = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]
cnt = [0] * (max(a) + 1)
kinds = 0
best = n + 1
l = 0
for r in range(n):
    cnt[a[r]] += 1
    if cnt[a[r]] == 1:
        kinds += 1
    while kinds >= k:
        best = min(best, r - l + 1)
        cnt[a[l]] -= 1
        if cnt[a[l]] == 0:
            kinds -= 1
        l += 1
print(best)

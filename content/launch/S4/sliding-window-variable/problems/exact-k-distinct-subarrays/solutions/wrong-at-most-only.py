import sys

# Bug: counts the blocks with AT MOST k different visitors and stops there. It forgets to take
# away the blocks with at most k - 1, so blocks with fewer than k visitors are counted too.
data = sys.stdin.buffer.read().split()
n, k = int(data[0]), int(data[1])
a = data[2:2 + n]
cnt = {}
left = 0
total = 0
for right in range(n):
    cnt[a[right]] = cnt.get(a[right], 0) + 1
    while len(cnt) > k:
        cnt[a[left]] -= 1
        if cnt[a[left]] == 0:
            del cnt[a[left]]
        left += 1
    total += right - left + 1
print(total)

import sys

# Mistake: searches from lo = 1, and the check never asks whether a chapter fits in x pages.
# A chapter longer than x simply "starts a new block" and the count looks fine, so a limit
# below the longest chapter seems to work.
data = sys.stdin.buffer.read().split()
n, k = int(data[0]), int(data[1])
p = [int(v) for v in data[2:2 + n]]


def blocks_at(x):
    blocks, cur = 1, 0
    for v in p:
        if cur + v > x:
            blocks += 1
            if blocks > k:
                return blocks
            cur = v
        else:
            cur += v
    return blocks


lo, hi = 1, sum(p)
ans = hi
while lo <= hi:
    mid = lo + (hi - lo) // 2
    if blocks_at(mid) <= k:
        ans = mid
        hi = mid - 1
    else:
        lo = mid + 1
starts = []
pos = 0
for j in range(k):
    start = pos
    cur = 0
    while pos < n and cur + p[pos] <= ans and n - (pos + 1) >= k - 1 - j:
        cur += p[pos]
        pos += 1
    if pos == start and pos < n:
        pos += 1
    starts.append(start + 1)
print(ans)
print(" ".join(map(str, starts)))

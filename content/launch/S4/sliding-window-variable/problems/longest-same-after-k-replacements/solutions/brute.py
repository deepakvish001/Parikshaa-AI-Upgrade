import sys

# Plainly correct: for every start l, extend to the right, keep the count of each colour and
# the largest count. The block l..r needs (length - largest count) repaints. Repaints only grow
# as the block grows, so stop when they pass k. Keep the longest block that fits.
data = sys.stdin.read().split()
n, k = int(data[0]), int(data[1])
s = data[2]
best = 0
for l in range(n):
    cnt = [0] * 26
    top = 0
    for r in range(l, n):
        c = ord(s[r]) - 65
        cnt[c] += 1
        top = max(top, cnt[c])
        if (r - l + 1) - top > k:
            break
        best = max(best, r - l + 1)
print(best)

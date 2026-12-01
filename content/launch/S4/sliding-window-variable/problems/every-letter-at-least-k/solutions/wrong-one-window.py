import sys

# Bug: one window with no limit on the number of letters. It shrinks from the left while the
# window is not a good piece. But "good" is not monotone: adding letters can make a bad window
# good again, so the shrinking throws away letters that a longer good piece needed.
data = sys.stdin.read().split()
n, k = int(data[0]), int(data[1])
s = data[2]
cnt = [0] * 26


def good():
    return all(c == 0 or c >= k for c in cnt)


best = 0
l = 0
for r in range(n):
    cnt[ord(s[r]) - 97] += 1
    while l <= r and not good():
        cnt[ord(s[l]) - 97] -= 1
        l += 1
    if l <= r:
        best = max(best, r - l + 1)
print(best)

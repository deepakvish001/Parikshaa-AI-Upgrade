import sys

# Plainly correct: try every stretch s[l..r], keep the letter counts as r grows, and check that
# every count is even.
data = sys.stdin.read().split()
n = int(data[0])
s = data[1]
best = 0
for l in range(n):
    cnt = [0] * 26
    for r in range(l, n):
        cnt[ord(s[r]) - 97] += 1
        if all(c % 2 == 0 for c in cnt):
            best = max(best, r - l + 1)
print(best)

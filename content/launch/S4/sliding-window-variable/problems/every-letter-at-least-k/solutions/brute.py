import sys

# Plainly correct: try every piece s[l..r], keep the letter counts as r grows, and check all 26
# letters: each one that appears must appear at least k times.
data = sys.stdin.read().split()
n, k = int(data[0]), int(data[1])
s = data[2]
best = 0
for l in range(n):
    cnt = [0] * 26
    for r in range(l, n):
        cnt[ord(s[r]) - 97] += 1
        if all(c == 0 or c >= k for c in cnt):
            best = max(best, r - l + 1)
print(best)

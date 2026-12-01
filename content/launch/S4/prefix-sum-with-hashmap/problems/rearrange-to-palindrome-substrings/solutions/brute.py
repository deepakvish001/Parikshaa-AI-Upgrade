import sys

# Plainly correct: try every stretch s[l..r], keep the letter counts as r grows, and check that at
# most 1 letter has an odd count (that is exactly when the letters can form a palindrome).
data = sys.stdin.read().split()
n = int(data[0])
s = data[1]
total = 0
for l in range(n):
    cnt = [0] * 26
    for r in range(l, n):
        cnt[ord(s[r]) - 97] += 1
        if sum(c % 2 for c in cnt) <= 1:
            total += 1
print(total)

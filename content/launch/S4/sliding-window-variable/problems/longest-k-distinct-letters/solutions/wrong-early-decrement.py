import sys

# Mistake: lowers "distinct" every time a letter leaves the window, even when more copies of
# that letter are still inside. Then distinct says "at most k" too early, and the window keeps
# more than k different letters.
data = sys.stdin.buffer.read().split()
n, k = int(data[0]), int(data[1])
s = data[2].decode()
count = [0] * 26
distinct = left = best = 0
for right in range(n):
    c = ord(s[right]) - 97
    if count[c] == 0:
        distinct += 1
    count[c] += 1
    while distinct > k:
        d = ord(s[left]) - 97
        count[d] -= 1
        distinct -= 1
        left += 1
    best = max(best, right - left + 1)
print(best)

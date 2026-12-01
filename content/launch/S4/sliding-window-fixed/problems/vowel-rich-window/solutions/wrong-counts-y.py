import sys

# Mistake: treats y as a vowel too ("aeiouy"). The statement says only a, e, i, o and u count,
# so any piece with a y gets 1 vowel too many.
data = sys.stdin.read().split()
s, k = data[0], int(data[1])
n = len(s)
V = set("aeiouy")
cnt = sum(1 for ch in s[:k] if ch in V)
best, start = cnt, 1
for i in range(k, n):
    cnt += (s[i] in V) - (s[i - k] in V)
    if cnt > best:
        best, start = cnt, i - k + 2
print(best, start)

import sys

# Plainly correct: try every start, grow the streak with a set until a song repeats, and keep
# the longest (the first one on a tie, because only a strictly longer streak replaces it).
# O(n^2), for the small tests only.
data = sys.stdin.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
best, start = 0, 0
for i in range(n):
    seen = set()
    j = i
    while j < n and a[j] not in seen:
        seen.add(a[j])
        j += 1
    if j - i > best:
        best, start = j - i, i
print(best, start + 1)

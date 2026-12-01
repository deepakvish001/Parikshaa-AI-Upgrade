import sys

# Mistake: counts the scores that are strictly more than h ("> h") instead of at least h
# (">= h"). A player with scores 4 4 4 4 gets level 3 instead of 4.
data = sys.stdin.buffer.read().split()
n = int(data[0])
s = sorted((int(x) for x in data[1:1 + n]), reverse=True)
ans = 0
for i in range(n):
    if s[i] > i + 1:
        ans = i + 1
print(ans)

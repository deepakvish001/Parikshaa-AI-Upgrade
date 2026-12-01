import sys

# Bug: treats "at least as many good days as bad days" as good enough. It accepts pre >= 0 and
# looks up the first prefix equal to pre, so stretches with a tie count too.
data = sys.stdin.read().split()
n = int(data[0])
s = data[1]
first = {0: -1}
pre = 0
best = 0
for i in range(n):
    pre += 1 if s[i] == "G" else -1
    if pre >= 0:
        best = i + 1
    elif pre in first:
        best = max(best, i - first[pre])
    first.setdefault(pre, i)
print(best)

import sys

# Mistake: adds the student to the count BEFORE counting, so every student also "clashes" with
# themself: each group of f students gives f * (f + 1) / 2 instead of f * (f - 1) / 2.
data = sys.stdin.buffer.read().split()
n = int(data[0])
cnt = {}
pairs = 0
for x in data[1:1 + n]:
    cnt[x] = cnt.get(x, 0) + 1
    pairs += cnt[x]
print(pairs)

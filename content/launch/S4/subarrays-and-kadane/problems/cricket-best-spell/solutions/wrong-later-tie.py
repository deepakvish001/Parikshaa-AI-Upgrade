import sys

# Mistake: starts fresh when the block so far is <= 0 instead of < 0. A block that adds up to
# exactly 0 is dropped, so on a tie the printed block starts later than the earliest one.
data = sys.stdin.buffer.read().split()
n = int(data[0])
v = [int(x) for x in data[1:1 + n]]
cur, s = v[0], 1
best, bl, br = v[0], 1, 1
for i in range(2, n + 1):
    if cur <= 0:
        cur, s = v[i - 1], i
    else:
        cur += v[i - 1]
    if cur > best:
        best, bl, br = cur, s, i
print(best, bl, br)

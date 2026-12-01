import sys

# Mistake: the textbook "reset to 0" Kadane with best = 0. A block that loses runs is never
# taken, so when every over is negative it prints "0 1 0", a block that does not exist.
data = sys.stdin.buffer.read().split()
n = int(data[0])
best, bl, br = 0, 1, 0
cur, s = 0, 1
for i in range(1, n + 1):
    cur += int(data[i])
    if cur > best:
        best, bl, br = cur, s, i
    if cur < 0:
        cur, s = 0, i + 1
print(best, bl, br)

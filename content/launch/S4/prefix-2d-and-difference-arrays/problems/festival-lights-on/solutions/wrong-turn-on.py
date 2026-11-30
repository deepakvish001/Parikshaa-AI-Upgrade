import sys

# Mistake: treats every switch as "turn on" instead of "flip". It counts the bulbs that at least
# 1 switch covers, so a bulb flipped twice (on, then off again) is wrongly counted as on.
data = sys.stdin.buffer.read().split()
n, m = int(data[0]), int(data[1])
d = [0] * (n + 2)
pos = 2
for _ in range(m):
    l, r = int(data[pos]), int(data[pos + 1])
    pos += 2
    d[l] += 1
    d[r + 1] -= 1
on, run = 0, 0
for i in range(1, n + 1):
    run += d[i]
    if run > 0:
        on += 1
print(on)

import sys

# Plainly correct: with fewer bags than shops nothing works. Otherwise try p = 1, 2, 3, ...
# and stop at the first size whose bag count is at most t (p = max(a) always works).
data = sys.stdin.read().split()
n, t = int(data[0]), int(data[1])
a = [int(v) for v in data[2:2 + n]]
if t < n:
    print(-1)
else:
    p = 1
    while sum((x + p - 1) // p for x in a) > t:
        p += 1
    print(p, sum((x + p - 1) // p for x in a))

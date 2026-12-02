import sys

# Plainly correct: try removing k = 0, 1, 2, ... songs from the front, and stop at the first k
# where the songs left are all different.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n = int(data[pos])
    a = data[pos + 1:pos + 1 + n]
    pos += 1 + n
    k = 0
    while len(set(a[k:])) != n - k:
        k += 1
    out.append(str(k))
print("\n".join(out))

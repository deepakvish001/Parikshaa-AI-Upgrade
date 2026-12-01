import sys

# Mistake: removes the group at d[r] instead of d[r + 1]. The group then leaves one stop too
# early, so stop r never counts them.
data = sys.stdin.buffer.read().split()
n, m = int(data[0]), int(data[1])
d = [0] * (n + 2)
pos = 2
for _ in range(m):
    l, r, x = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
    pos += 3
    d[l] += x
    d[r] -= x
run = 0
load = []
for i in range(1, n + 1):
    run += d[i]
    load.append(run)
print(" ".join(map(str, load)))

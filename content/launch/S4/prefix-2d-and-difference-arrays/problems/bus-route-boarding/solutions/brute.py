import sys

# Plainly correct: for every group, add x to every stop from l to r, one stop at a time.
data = sys.stdin.read().split()
n, m = int(data[0]), int(data[1])
load = [0] * (n + 1)
pos = 2
for _ in range(m):
    l, r, x = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
    pos += 3
    for i in range(l, r + 1):
        load[i] += x
print(" ".join(map(str, load[1:])))

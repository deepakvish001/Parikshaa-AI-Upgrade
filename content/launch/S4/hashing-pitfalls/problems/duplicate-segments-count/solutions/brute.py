import sys

# The simplest idea: compare every pair of segments, as they are and turned round.
data = sys.stdin.read().split()
n = int(data[0])
segs = [tuple(int(v) for v in data[1 + 4 * i:5 + 4 * i]) for i in range(n)]
pairs = 0
for i in range(n):
    x1, y1, x2, y2 = segs[i]
    for j in range(i + 1, n):
        if segs[j] == (x1, y1, x2, y2) or segs[j] == (x2, y2, x1, y1):
            pairs += 1
print(pairs)

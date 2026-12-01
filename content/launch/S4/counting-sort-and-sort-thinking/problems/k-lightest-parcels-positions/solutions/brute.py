import sys

# Plainly correct: parcel i goes on the van when fewer than k parcels come before it in the
# (weight, position) order, that is, are lighter, or equally heavy at a smaller position.
data = sys.stdin.read().split()
n, k = int(data[0]), int(data[1])
w = [int(x) for x in data[2:2 + n]]
out = []
for i in range(n):
    before = 0
    for j in range(n):
        if w[j] < w[i] or (w[j] == w[i] and j < i):
            before += 1
    if before < k:
        out.append(i + 1)
print(" ".join(map(str, out)))

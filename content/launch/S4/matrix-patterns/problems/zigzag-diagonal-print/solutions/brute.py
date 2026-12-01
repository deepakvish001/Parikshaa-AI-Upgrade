import sys

# Plainly correct, a different idea: put every cell into the bucket of its diagonal i + j,
# scanning rows top to bottom. Inside a bucket the cells are then in down-left order
# (row going up). Even diagonals must go up-right, so print those buckets reversed.
data = sys.stdin.read().split()
n, m = int(data[0]), int(data[1])
buckets = [[] for _ in range(n + m - 1)]
for i in range(n):
    for j in range(m):
        buckets[i + j].append(data[2 + i * m + j])
for d, b in enumerate(buckets):
    print(" ".join(reversed(b) if d % 2 == 0 else b))

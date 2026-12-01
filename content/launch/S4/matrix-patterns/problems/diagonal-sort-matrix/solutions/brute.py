import sys

# Plainly correct: put every book in a bucket by i - j, sort each bucket, then deal the books
# back in row order. Row order meets the cells of each slant from top to bottom.
data = sys.stdin.read().split()
n, m = int(data[0]), int(data[1])
g = [[int(data[2 + i * m + j]) for j in range(m)] for i in range(n)]
buckets = {}
for i in range(n):
    for j in range(m):
        buckets.setdefault(i - j, []).append(g[i][j])
for key in buckets:
    buckets[key].sort(reverse=True)   # pop() then gives the smallest first
for i in range(n):
    for j in range(m):
        g[i][j] = buckets[i - j].pop()
print("\n".join(" ".join(map(str, row)) for row in g))

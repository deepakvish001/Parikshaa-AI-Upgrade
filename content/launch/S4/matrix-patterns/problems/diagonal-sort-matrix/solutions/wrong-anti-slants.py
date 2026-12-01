import sys

# Bug: groups the cells by i + j, the anti-diagonals that go down and to the LEFT, so it sorts
# the wrong lines of cubbies.
data = sys.stdin.read().split()
n, m = int(data[0]), int(data[1])
g = [[int(data[2 + i * m + j]) for j in range(m)] for i in range(n)]
buckets = {}
for i in range(n):
    for j in range(m):
        buckets.setdefault(i + j, []).append(g[i][j])
for key in buckets:
    buckets[key].sort(reverse=True)
for i in range(n):
    for j in range(m):
        g[i][j] = buckets[i + j].pop()
print("\n".join(" ".join(map(str, row)) for row in g))

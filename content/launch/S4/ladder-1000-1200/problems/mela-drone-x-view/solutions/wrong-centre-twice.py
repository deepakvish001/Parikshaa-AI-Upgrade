import sys

# Mistake: adds the 2 line totals and forgets that the plot under the drone lies on both lines,
# so that plot is counted twice.
data = sys.stdin.buffer.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n, m = int(data[pos]), int(data[pos + 1])
    pos += 2
    a = [[int(x) for x in data[pos + i * m:pos + (i + 1) * m]] for i in range(n)]
    pos += n * m
    slash = [0] * (n + m - 1)
    back = [0] * (n + m - 1)
    for i in range(n):
        for j in range(m):
            slash[i + j] += a[i][j]
            back[i - j + m - 1] += a[i][j]
    best = -1
    for i in range(n):
        for j in range(m):
            best = max(best, slash[i + j] + back[i - j + m - 1])
    out.append(str(best))
print("\n".join(out))

import sys

# Mistake: counts "<= 0" instead of "< 0". A change of 0 degrees is no change, not a fall,
# so every 0 in the table is counted by mistake.
data = sys.stdin.buffer.read().split()
n, m = int(data[0]), int(data[1])
g = [[int(x) for x in data[2 + i * m:2 + (i + 1) * m]] for i in range(n)]
i, j, count = n - 1, 0, 0
while i >= 0 and j < m:
    if g[i][j] <= 0:
        count += m - j
        i -= 1
    else:
        j += 1
print(count)

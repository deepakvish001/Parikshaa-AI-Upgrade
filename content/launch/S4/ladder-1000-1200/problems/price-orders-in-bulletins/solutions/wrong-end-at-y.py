import sys

# Mistake: in the difference array of bulletins it puts the -1 at y instead of y + 1, so the last
# order of every bulletin is never counted for that bulletin.
data = sys.stdin.buffer.read().split()
n, m, k = int(data[0]), int(data[1]), int(data[2])
a = [0] + [int(x) for x in data[3:3 + n]]
pos = 3 + n
orders = []
for _ in range(m):
    orders.append((int(data[pos]), int(data[pos + 1]), int(data[pos + 2])))
    pos += 3
use = [0] * (m + 2)
for _ in range(k):
    x, y = int(data[pos]), int(data[pos + 1])
    pos += 2
    use[x] += 1
    use[y] -= 1
add = [0] * (n + 2)
times = 0
for j in range(1, m + 1):
    times += use[j]
    l, r, d = orders[j - 1]
    add[l] += d * times
    add[r + 1] -= d * times
run = 0
out = []
for i in range(1, n + 1):
    run += add[i]
    out.append(a[i] + run)
print(" ".join(map(str, out)))

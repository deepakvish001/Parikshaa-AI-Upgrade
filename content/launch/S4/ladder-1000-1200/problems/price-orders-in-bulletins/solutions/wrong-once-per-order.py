import sys

# Mistake: finds which orders are used, but adds each used order's d only once, as if a second
# bulletin naming the same order changed nothing.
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
    use[y + 1] -= 1
add = [0] * (n + 2)
times = 0
for j in range(1, m + 1):
    times += use[j]
    if times > 0:
        l, r, d = orders[j - 1]
        add[l] += d
        add[r + 1] -= d
run = 0
out = []
for i in range(1, n + 1):
    run += add[i]
    out.append(a[i] + run)
print(" ".join(map(str, out)))

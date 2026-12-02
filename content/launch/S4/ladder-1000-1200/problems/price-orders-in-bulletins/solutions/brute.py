import sys

# Plainly correct: read out every bulletin, and for every order it names, add d to every stall
# from l to r, 1 stall at a time.
data = sys.stdin.read().split()
n, m, k = int(data[0]), int(data[1]), int(data[2])
a = [int(x) for x in data[3:3 + n]]
pos = 3 + n
orders = []
for _ in range(m):
    orders.append((int(data[pos]), int(data[pos + 1]), int(data[pos + 2])))
    pos += 3
for _ in range(k):
    x, y = int(data[pos]), int(data[pos + 1])
    pos += 2
    for j in range(x, y + 1):
        l, r, d = orders[j - 1]
        for i in range(l, r + 1):
            a[i - 1] += d
print(" ".join(map(str, a)))

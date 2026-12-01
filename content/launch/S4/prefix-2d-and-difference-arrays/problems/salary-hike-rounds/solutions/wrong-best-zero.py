import sys

# Mistake: starts the best pay at 0. When cuts push every final pay below 0, no worker beats 0,
# and it prints "0 0", a pay that nobody has.
data = sys.stdin.buffer.read().split()
n, q = int(data[0]), int(data[1])
a = [int(t) for t in data[2:2 + n]]
d = [0] * (n + 2)
pos = 2 + n
for _ in range(q):
    l, r, x = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
    pos += 3
    d[l] += x
    d[r + 1] -= x
best, who, run = 0, 0, 0
for i in range(1, n + 1):
    run += d[i]
    pay = a[i - 1] + run
    if pay > best:
        best, who = pay, i
print(best, who)

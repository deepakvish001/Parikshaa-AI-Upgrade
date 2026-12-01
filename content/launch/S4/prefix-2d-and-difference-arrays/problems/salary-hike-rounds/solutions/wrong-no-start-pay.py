import sys

# Mistake: finds the worker with the largest total raise, and forgets to add the starting pay.
# A big raise on a small pay can lose to a small raise on a big pay.
data = sys.stdin.buffer.read().split()
n, q = int(data[0]), int(data[1])
d = [0] * (n + 2)
pos = 2 + n
for _ in range(q):
    l, r, x = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
    pos += 3
    d[l] += x
    d[r + 1] -= x
best, who, run = None, 0, 0
for i in range(1, n + 1):
    run += d[i]
    if best is None or run > best:
        best, who = run, i
print(best, who)

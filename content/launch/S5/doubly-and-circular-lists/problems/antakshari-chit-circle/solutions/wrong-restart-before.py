import sys

# Wrong: after a friend leaves, the next round starts at the friend BEFORE them
# (cur = prv[victim]) instead of the friend after them. Every later count is one seat off.
data = sys.stdin.read().split()
n = int(data[0])
chits = [int(x) for x in data[1:1 + n]]
nxt = [0] * (n + 1)
prv = [0] * (n + 1)
for p in range(1, n + 1):
    nxt[p] = p % n + 1
    prv[p] = (p - 2) % n + 1
cur = 1
r = n
order = []
for k in chits:
    m = (k - 1) % r
    if m <= r - m:
        for _ in range(m):
            cur = nxt[cur]
    else:
        for _ in range(r - m):
            cur = prv[cur]
    victim = cur
    order.append(victim)
    before, after = prv[victim], nxt[victim]
    nxt[before] = after
    prv[after] = before
    cur = before
    r -= 1
print(" ".join(map(str, order)))

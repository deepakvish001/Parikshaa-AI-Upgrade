import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
after, side = [-1] * n, [-1] * n
if kind in ("flat", "deep"):
    link = after if kind == "flat" else side
    for i in range(n - 1):
        link[i] = i + 1
elif kind == "comb":
    spine, i = 0, 1
    while i < n:
        side[spine] = i
        if i + 1 < n:
            after[spine] = i + 1
        spine = i
        i += 2
elif kind == "teeth":
    spine, i = 0, 1
    while i < n:
        side[spine] = i
        if i + 1 < n:
            after[spine] = i + 1
        spine = i + 1
        i += 2
else:
    free = [(0, 0), (0, 1)]
    for i in range(1, n):
        if kind == "bushy":
            at = max(rng.randrange(len(free)), rng.randrange(len(free)))
        else:
            at = rng.randrange(len(free))
        free[at], free[-1] = free[-1], free[at]
        node, which = free.pop()
        (side if which else after)[node] = i
        free.append((i, 0))
        free.append((i, 1))
label = [1] + rng.sample(range(2, n + 1), n - 1)
val = [0] * n
a = [0] * n
s = [0] * n
for i in range(n):
    at = label[i] - 1
    val[at] = rng.randint(1, 10**6 if kind != "bushy" else 3)
    a[at] = 0 if after[i] < 0 else label[after[i]]
    s[at] = 0 if side[i] < 0 else label[side[i]]
print(n)
print(*val)
print(*a)
print(*s)

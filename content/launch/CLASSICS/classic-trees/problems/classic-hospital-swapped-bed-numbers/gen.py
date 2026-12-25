import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind, how = A[1], A[2], A[3]
a = sorted(rng.sample(range(1, 4 * n + 1) if kind.startswith("small") else range(1, 10**9 + 1), n))
shape = kind.split("-")[1]
rows = []
order = [0] * n
todo = [(0, n, 0, 0)]
while todo:
    lo, hi, par, side = todo.pop()
    if shape == "bal":
        m = (lo + hi) // 2
    elif shape == "up":
        m = lo
    elif shape == "down":
        m = hi - 1
    elif shape == "zig":
        m = lo if (hi - lo) % 2 else hi - 1
    else:
        m = rng.randrange(lo, hi)
    rows.append([a[m], 0, 0])
    me = len(rows)
    order[m] = me - 1
    if par:
        rows[par - 1][side] = me
    if m + 1 < hi:
        todo.append((m + 1, hi, me, 2))
    if lo < m:
        todo.append((lo, m, me, 1))
if how == "near":
    i = rng.randrange(n - 1)
    j = i + 1
elif how == "ends":
    i, j = 0, n - 1
elif how == "two":
    i = rng.randrange(n - 2)
    j = i + 2
elif how == "first":
    i, j = 0, rng.randrange(1, n)
elif how == "last":
    i, j = rng.randrange(n - 1), n - 1
elif how == "deep":
    i, j = n - 3, n - 1
else:
    i, j = rng.sample(range(n), 2)
x, y = order[i], order[j]
rows[x][0], rows[y][0] = rows[y][0], rows[x][0]
print(n)
for r in rows:
    print(*r)

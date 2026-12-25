import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind, target = A[1], A[2], A[3]
if kind.startswith("small"):
    a = sorted(rng.sample(range(1, 3 * n + 1), n))
elif kind.startswith("big"):
    a = sorted(rng.sample(range(10**9 - 4 * n, 10**9 + 1), n))
else:
    a = sorted(rng.sample(range(1, 10**9 + 1), n))
shape = kind.split("-")[1]
rows = []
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
    if par:
        rows[par - 1][side] = me
    if m + 1 < hi:
        todo.append((m + 1, hi, me, 2))
    if lo < m:
        todo.append((lo, m, me, 1))
if target == "hit" and n > 1:
    i, j = rng.sample(range(n), 2)
    k = a[i] + a[j]
elif target == "double":
    k = 2 * a[rng.randrange(n)]
elif target == "top":
    k = a[-1] + a[-2] if n > 1 else 2 * a[-1]
elif target == "bottom":
    k = a[0] + a[1] if n > 1 else 2 * a[0]
elif target == "none":
    k = min(2 * 10**9, a[-1] + a[-2] + 1) if n > 1 else 7
elif target == "middle":
    k = a[n // 2] + a[n // 2 - 1] if n > 1 else a[0]
else:
    k = rng.randint(1, 6 * n)
print(n, max(1, min(k, 2 * 10**9)))
for r in rows:
    print(*r)

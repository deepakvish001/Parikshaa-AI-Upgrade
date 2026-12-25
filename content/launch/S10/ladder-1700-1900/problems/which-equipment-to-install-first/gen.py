import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, m, kind = A[1], A[2], A[3]
top_t = 9 if n <= 8 and kind != "big" else 10**4
top_p = 9 if n <= 8 and kind != "big" else 10**4
t = arr(n, 1, top_t)
rows = []
for j in range(m):
    if kind == "pairs":
        need = rng.sample(range(n), min(n, 2))
    elif kind == "single":
        need = [rng.randrange(n)]
    elif kind == "all":
        need = list(range(n))
    elif kind == "nested":
        need = list(range(rng.randint(1, n)))
    elif kind == "shared":
        hub = 0
        need = [hub] + rng.sample(range(n), rng.randint(0, min(n, 2)))
    elif kind == "big":
        need = rng.sample(range(n), rng.randint(max(1, n - 3), n))
    else:
        need = rng.sample(range(n), rng.randint(1, min(n, 4)))
    need = set(need)
    rows.append((rng.randint(1, top_p), "".join("1" if i in need else "0" for i in range(n))))
if kind == "big":
    t = arr(n, 9000, 10**4)
    rows = [(rng.randint(9000, 10**4), s) for _, s in rows]
print(n, m)
print(*t)
for p, s in rows:
    print(p, s)

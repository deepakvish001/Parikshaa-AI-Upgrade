import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
q = n
top = 2 * n + 2 if n <= 60 else 10**6
s = sorted(rng.sample(range(1, top), n))
pool = rng.sample(range(2, top + n + 1), n)
if kind == "nest":
    s = list(range(1, n + 1))
    e = list(range(2 * n, n, -1))
elif kind == "chain":
    s = list(range(1, n + 1))
    e = list(range(n + 1, 2 * n + 1))
elif kind == "short":
    s = list(range(1, 2 * n, 2))
    e = [x + 1 for x in s]
else:
    used, e = set(), []
    for x in s:
        y = x + rng.randint(1, max(2, top // rng.choice([1, 2, 8])))
        while y in used or y > 10**6:
            y = rng.randint(x + 1, min(10**6, x + 10**5))
        used.add(y)
        e.append(y)
order = list(range(n))
rng.shuffle(order)
print(n, q)
for i in order:
    print(s[i], e[i])
last = max(e)
for _ in range(q):
    L, R = sorted((rng.randint(1, last), rng.randint(1, last)))
    if kind in ("nest", "chain") or rng.random() < 0.4:
        L, R = rng.randint(1, 3), last - rng.randint(0, 2)
        L, R = min(L, R), max(L, R)
    if kind == "edge":
        L = s[rng.randrange(n)]
        R = max(L, e[rng.randrange(n)])
    print(L, R)

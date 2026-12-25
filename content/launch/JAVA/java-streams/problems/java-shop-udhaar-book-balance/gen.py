import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, d, m, kind = A[1], A[2], A[3], A[4]
def name(i):
    s = ""
    while True:
        s = chr(97 + i % 26) + s
        i //= 26
        if i == 0:
            return s
pool = [name(i * 7 + 3) for i in range(d)]
rows = []
if kind == "settle":
    while len(rows) + 1 < n:
        p, a = rng.choice(pool), rng.randint(1, m)
        rows += [(p, a), (p, -a)]
    if len(rows) < n:
        rows.append((pool[0], rng.randint(1, m)))
    rng.shuffle(rows)
elif kind == "big":
    rows = [(rng.choice(pool), m) for _ in range(n)]
elif kind == "neg":
    rows = [(rng.choice(pool), -m) for _ in range(n)]
elif kind == "unique":
    rows = [(name(i), rng.randint(-m, m)) for i in range(n)]
    rng.shuffle(rows)
else:
    rows = [(rng.choice(pool), rng.randint(-m, m)) for _ in range(n)]
print(n)
for r in rows:
    print(*r)

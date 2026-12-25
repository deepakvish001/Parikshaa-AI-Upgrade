import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, d, kind = A[1], A[2], A[3], A[4]
def room():
    return rng.randint(1, n)
names = list(range(1, n + 1))
rng.shuffle(names)
few = rng.randint(1, max(1, min(3, n)))
subject = [rng.randint(1, few) for _ in range(n)]
amount = [rng.randint(-5, 5) for _ in range(n)]
tubes = []
if kind == "path" or kind == "pathmix" or kind == "huge":
    m = n - 1
    d = min(d, m)
    tubes = [(names[i], names[i + 1]) for i in range(m)]
    if kind != "path":
        rng.shuffle(tubes)
elif kind in ("star", "starbig"):
    m = n - 1
    d = min(d, m)
    tubes = [(names[0], names[i]) for i in range(1, n)]
    rng.shuffle(tubes)
else:
    tubes = [(room(), room()) for _ in range(m)]
if kind == "huge":
    subject = [n] * n
    amount = [1000 if i % 2 else -1000 for i in range(n)]
    d = 0 if n < 3 else min(d, 3000)
if kind in ("distinct", "path", "starbig"):
    subject = list(range(1, n + 1))
    rng.shuffle(subject)
    subject = [(x + 1) // 2 for x in subject]
    amount = [rng.randint(1, 1000) * rng.choice((1, -1)) for _ in range(n)]
if kind == "slipsonly":
    amount = [-rng.randint(0, 5) for _ in range(n)]
if kind == "alld":
    d = m
if kind == "nod":
    d = 0
print(n, m, d)
print(*subject)
print(*amount)
for u, v in tubes:
    print(u, v)

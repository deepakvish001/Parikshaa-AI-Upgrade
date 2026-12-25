import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, n = A[1], A[2]
def room(floors, per):
    return rng.randrange(floors) * 100 + rng.randrange(1, per + 1)
if kind == "small":
    n = rng.randint(1, n)
    rows = [(room(3, 3), room(3, 3)) for _ in range(n)]
elif kind == "chain":
    path = [room(3, 4) for _ in range(n + 1)]
    rows = [(path[i], path[i + 1]) for i in range(n)]
    rng.shuffle(rows)
elif kind == "cross":
    rows = [(room(2, 3), room(2, 3) + 200 * rng.randrange(2)) for _ in range(n)]
elif kind == "any":
    rows = [(rng.randint(1, 10**9), rng.randint(1, 10**9)) for _ in range(n)]
elif kind == "floors":
    rows = [(room(50, 99), room(50, 99)) for _ in range(n)]
elif kind == "distinct":
    base = rng.sample(range(10**6), n)
    rows = [(x * 100 + 1, x * 100 + 2 if rng.random() < 0.5 else (x + 1) * 1000 % 999999999 + 3) for x in base]
elif kind == "heap":
    rows = [(10**9, 10**9 - 1 if i % 2 else 1) for i in range(n)]
else:
    order = list(range(n + 1))
    rng.shuffle(order)
    rows = [(order[i] + 1, order[i + 1] + 1) for i in range(n)]
print(len(rows))
for a, b in rows:
    print(a, b)

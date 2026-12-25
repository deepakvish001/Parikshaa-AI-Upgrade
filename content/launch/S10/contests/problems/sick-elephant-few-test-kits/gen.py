import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, K, kind = A[1], A[2], A[3], A[4]
def row(members):
    return "".join("1" if i in members else "0" for i in range(n))
people = list(range(n))
rng.shuffle(people)
rows = []
if kind == "single":
    rows = [row({people[i % n]}) for i in range(m)]
elif kind == "bits":
    for b in range(4):
        rows.append(row({people[i] for i in range(n) if i >> b & 1}))
    rows += [row({p}) for p in people]
elif kind == "prefix":
    rows = [row(set(people[: i % n + 1])) for i in range(m)]
elif kind == "mixed":
    rows = [row({p}) for p in people[: max(1, n - 1)]]
    while len(rows) < m:
        rows.append(row(set(rng.sample(people, rng.randint(max(1, n // 3), max(1, (2 * n) // 3))))))
elif kind == "half":
    rows = [row(set(rng.sample(people, n // 2))) for _ in range(m)]
elif kind == "small":
    rows = [row(set(rng.sample(people, rng.randint(1, min(3, n))))) for _ in range(m)]
elif kind == "big":
    rows = [row(set(rng.sample(people, max(0, n - rng.randint(1, min(3, n)))))) for _ in range(m)]
elif kind == "twins":
    rest = people[2:]
    rows = []
    for _ in range(m):
        s = set(rng.sample(rest, rng.randint(0, len(rest))))
        if rng.random() < 0.5:
            s |= set(people[:2])
        rows.append(row(s))
else:
    rows = [row({i for i in range(n) if rng.random() < 0.5}) for _ in range(m)]
rows = rows[:m]
rng.shuffle(rows)
print(n, len(rows), K)
for r in rows:
    print(r)

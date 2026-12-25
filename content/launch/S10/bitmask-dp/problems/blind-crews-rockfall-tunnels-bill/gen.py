import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]
crews = []
def some(k):
    return rng.sample(range(1, n + 1), k)
for _ in range(m):
    crews.append((rng.randint(1, 20), some(rng.randint(1, n))))
if kind == "single":
    crews = [(rng.randint(1, 20), some(1)) for _ in range(m)]
elif kind == "onecrew":
    crews = [(rng.randint(1, 20), some(n))] * 1
elif kind == "wide":
    crews = [(rng.randint(1, 20), some(rng.randint(max(1, n - 2), n))) for _ in range(m)]
elif kind == "mixed":
    crews = [(rng.randint(2, 4), some(n))]
    for _ in range(m - 1):
        crews.append((rng.randint(3, 30), some(rng.randint(1, min(2, n)))))
elif kind == "nested":
    order = some(n)
    crews = [(rng.randint(1, 3) + j % n, order[: j % n + 1]) for j in range(m)]
elif kind == "pairs":
    crews = [(rng.randint(5, 9), some(min(2, n))) for _ in range(m)]
elif kind == "dead":
    lost = rng.randint(1, n)
    crews = []
    others = [t for t in range(1, n + 1) if t != lost]
    for _ in range(m):
        if others:
            crews.append((rng.randint(1, 20), rng.sample(others, rng.randint(1, len(others)))))
if kind in ("big", "bigmixed", "bigone"):
    if kind == "bigone":
        crews = [(10**6, some(n))]
    elif kind == "bigmixed":
        crews = [(rng.randint(3 * 10**5, 4 * 10**5), some(n))]
        for _ in range(m - 1):
            crews.append((rng.randint(5 * 10**5, 10**6), some(rng.randint(1, 3))))
    else:
        crews = [(rng.randint(9 * 10**5, 10**6), some(rng.randint(max(1, n // 2), n))) for _ in range(m)]
        crews[0] = (10**6, some(n))
if kind not in ("dead",):
    covered = {t for _, s in crews for t in s}
    missing = [t for t in range(1, n + 1) if t not in covered]
    for i, t in enumerate(missing):
        if len(crews) < 30:
            crews.append((rng.randint(1, 20), [t]))
        else:
            fee, s = crews[i]
            crews[i] = (fee, s + [t])
if not crews:
    crews = [(1, [2 if lost == 1 else 1])]
crews = crews[:30]
print(n, len(crews))
for fee, s in crews:
    print(fee, len(s), *s)

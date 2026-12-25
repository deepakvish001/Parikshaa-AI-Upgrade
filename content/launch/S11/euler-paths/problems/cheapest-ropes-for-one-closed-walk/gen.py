import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]
if kind == "tiny":
    x = sorted(rng.sample(range(1, 3 * n + 1), n))
elif kind == "ends":
    x = sorted([1, 10**9] + rng.sample(range(2, 10**9), n - 2))
elif n <= 10:
    x = sorted(rng.sample(range(1, 40), n))
else:
    x = sorted(rng.sample(range(1, 10**9), n))
es = []
def loop(group):
    if len(group) > 1:
        for i in range(len(group)):
            es.append((group[i - 1], group[i]))
if kind in ("random", "tiny", "ends"):
    for _ in range(m):
        es.append(tuple(rng.sample(range(1, n + 1), 2)))
elif kind == "loops":
    ids = list(range(1, n + 1))
    rng.shuffle(ids)
    at = 0
    while at + 1 < len(ids) and len(es) < m:
        step = rng.randint(2, 3)
        loop(ids[at:at + step])
        at += step + rng.randint(0, 1)
elif kind == "mixed":
    k = rng.randint(2, 3) if n <= 10 else m // 30 + 2
    for r in range(k):
        loop(list(range(1 + r, n + 1, k))[:max(2, m // k)])
elif kind == "far":
    loop([1, 2])
    loop([n - 1, n])
elif kind == "pairs":
    for i in range(1, n, 3):
        es.append((i, i + 1))
        es.append((i, i + 1))
elif kind == "nested":
    for i in range(1, n // 2 + 1):
        es.append((i, n + 1 - i))
elif kind == "none":
    pass
es = es[:m]
rng.shuffle(es)
print(n, len(es))
print(*x)
for a, b in es:
    print(a, b)

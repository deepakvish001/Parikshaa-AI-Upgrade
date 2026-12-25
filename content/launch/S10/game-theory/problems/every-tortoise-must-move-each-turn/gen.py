import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, m, q, total, kind = A[1], A[2], A[3], A[4], A[5]
label = perm(n)
es = []
if kind == "chain":
    es = [(i, i + 1) for i in range(n - 1)]
    while len(es) < m:
        a = rng.randrange(n - 1)
        es.append((a, rng.randint(a + 1, n - 1)))
elif kind == "near":
    while len(es) < m and n > 1:
        a = rng.randrange(n - 1)
        es.append((a, min(n - 1, a + rng.randint(1, 3))))
elif kind == "star":
    es = [(0, rng.randint(1, n - 1)) for _ in range(m)]
elif kind == "empty" or n < 2:
    es = []
else:
    while len(es) < m:
        a, b = rng.sample(range(n), 2)
        es.append((min(a, b), max(a, b)))
rng.shuffle(es)
print(n, len(es), q)
for a, b in es:
    print(label[a], label[b])
sizes = [1] * q
for _ in range(total - q):
    sizes[rng.randrange(q)] += 1
for k in sizes:
    if kind == "chain" and rng.random() < 0.5:
        print(k, *[label[rng.randint(0, n // 4)] for _ in range(k)])
    else:
        print(k, *[rng.randint(1, n) for _ in range(k)])

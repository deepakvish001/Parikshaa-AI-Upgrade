import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, m, kind = A[1], A[2], A[3]
es = []
name = perm(n)
if kind == "random":
    es = [(rng.randint(1, n), rng.randint(1, n)) for _ in range(m)]
elif kind == "dag":
    if n > 1:
        for _ in range(m):
            a, b = sorted(rng.sample(range(n), 2))
            es.append((name[a], name[b]))
elif kind == "ring":
    es = [(name[i], name[(i + 1) % n]) for i in range(n)][:m]
elif kind == "line":
    es = [(i, i + 1) for i in range(1, n)][:m]
elif kind == "backline":
    es = [(i + 1, i) for i in range(1, n)][:m]
elif kind == "shuffled":
    es = [(name[i], name[i + 1]) for i in range(n - 1)][:m]
elif kind == "tail_into_loop":
    es = [(i, i + 1) for i in range(1, n)][:m - 1] + [(n, n)]
elif kind == "loop_at_start":
    es = [(i, i + 1) for i in range(1, n)][:m - 1] + [(2 if n > 1 else 1, 1)]
elif kind == "selfloops":
    es = [(x, x) for x in rng.sample(range(1, n + 1), max(1, n // 4))]
    while len(es) < m and n > 1:
        a, b = sorted(rng.sample(range(n), 2))
        es.append((name[a], name[b]))
elif kind == "halves":
    h = n // 2
    for i in range(h - 1):
        es.append((name[i], name[i + 1]))
    if h > 1:
        es.append((name[h - 1], name[0]))
    while len(es) < m and n - h > 1:
        a, b = sorted(rng.sample(range(h, n), 2))
        es.append((name[a], name[b]))
    for _ in range(max(1, n // 20)):
        if len(es) < m and h > 0:
            es.append((name[rng.randrange(h, n)], name[rng.randrange(h)]))
elif kind == "star":
    es = [(1, i) for i in range(2, n + 1)][:m]
es = es[:m]
if kind not in ("line", "backline"):
    rng.shuffle(es)
print(n, len(es))
for u, v in es:
    print(u, v)

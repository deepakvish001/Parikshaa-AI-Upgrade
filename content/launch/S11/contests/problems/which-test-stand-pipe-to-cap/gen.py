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
def walk(length, closed, lo, hi):
    start = rng.randint(lo, hi)
    cur = start
    out = []
    for i in range(length):
        nxt = start if closed and i == length - 1 else rng.randint(lo, hi)
        out.append((cur, nxt))
        cur = nxt
    return out
if kind == "random":
    es = [(rng.randint(1, n), rng.randint(1, n)) for _ in range(m)]
elif kind == "tree":
    es = [(rng.randint(1, i - 1), i) for i in range(2, min(n, m + 1) + 1)] or [(1, 1)]
elif kind == "star":
    es = [(1, i) for i in range(2, min(n, m + 1) + 1)] or [(1, 1)]
elif kind == "path":
    es = [(i - 1, i) for i in range(2, min(n, m + 1) + 1)] or [(1, 1)]
elif kind == "ring":
    k = min(n, m)
    es = [(i, i % k + 1) for i in range(1, k + 1)]
elif kind == "closed":
    es = walk(m, True, 1, n)
elif kind == "trail":
    es = walk(m, False, 1, n)
elif kind == "tail":
    es = walk(max(1, m - 1), True, 1, max(1, n - 1))
    es.append((es[0][0], n))
elif kind == "lonely":
    es = walk(max(1, m - 1), rng.random() < 0.5, 1, max(1, n - 2))
    es.append((max(1, n - 1), n))
elif kind == "three":
    es = [(1, 1), (min(2, n), min(3, n)), (n, n)]
    es += [(1, 1) for _ in range(m - 3)]
elif kind == "bells":
    a = n // 2
    es = [(i, i % a + 1) for i in range(1, a + 1)]
    es += [(a + i, a + i % (n - a) + 1) for i in range(1, n - a + 1)]
    es = es[:m - 1] + [(1, a + 1)]
elif kind == "petals":
    i = 2
    while len(es) + 3 <= m and i + 1 <= n:
        es += [(1, i), (i, i + 1), (i + 1, 1)]
        i += 2
    es = es or [(1, 1)]
rng.shuffle(es)
name = perm(n)
print(n, len(es))
for u, v in es:
    if rng.random() < 0.5:
        u, v = v, u
    print(name[u - 1], name[v - 1])

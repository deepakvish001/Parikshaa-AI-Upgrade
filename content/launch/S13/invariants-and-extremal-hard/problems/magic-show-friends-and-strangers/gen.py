import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


T, lo, hi, want, kind = A[1:6]
print(T)
for _ in range(T):
    n = rng.randint(lo, hi)
    pool = [k for k in range(2, min(n - 1, 40)) if want < 0 or k % 4 == want] or [2]
    if n > 60 and want >= 0:
        pool.append(n - 2 - (n - 2 - want) % 4)
    k = rng.choice(pool)
    if n == 7 and lo < 8 and hi < 8:
        k = 5
    room = n * (n - 1) // 2
    top = min(room, 60000 // T)
    if kind == "loops":
        base = [(i, i % n + 1) for i in range(1, n + 1)]
        cut = rng.randint(3, n)
        es = [(i, i % cut + 1) for i in range(1, cut + 1)][:top] if cut <= top else []
        es = [(min(e), max(e)) for e in es]
    elif kind == "match":
        c = rng.randint(1, min(n // 2, top))
        ids = perm(n)
        es = [tuple(sorted(ids[2 * i:2 * i + 2])) for i in range(c)]
        if rng.randint(0, 1) and c > 1:
            es.append(tuple(sorted((ids[0], ids[2]))))
    elif kind == "star":
        es = [(1, i) for i in range(2, min(n, top) + 1)]
    elif kind == "full":
        es = [(i, j) for i in range(1, n + 1) for j in range(i + 1, n + 1)][:top]
    elif kind == "none":
        es = []
    else:
        m = rng.randint(0, top) if n < 60 else top
        chosen = set()
        while len(chosen) < m:
            u, v = rng.randint(1, n), rng.randint(1, n)
            if u != v:
                chosen.add((min(u, v), max(u, v)))
        es = sorted(chosen)
    es = [e if rng.randint(0, 1) else e[::-1] for e in dict.fromkeys(es)]
    rng.shuffle(es)
    print(n, k, len(es))
    for e in es:
        print(*e)

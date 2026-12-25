import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, k, extra, kind, how = A[1:6]
E = []
seen = set()


def join(u, v):
    if u != v and (min(u, v), max(u, v)) not in seen:
        seen.add((min(u, v), max(u, v)))
        E.append((u, v))


if kind == "band":
    # one long line first, then every kid with the k kids before it, and the rest at the far end
    for i in range(1, n):
        join(i, i + 1)
    for i in range(3, n + 1):
        for j in range(max(1, i - k), i - 1):
            join(j, i)
    need_more = k * (n - 1) + 1 + extra
    i = n
    while len(E) < need_more:
        for j in range(1, i - k):
            if len(E) < need_more:
                join(j, i)
        i -= 1
elif kind == "lump":
    # a crowd of size extra where all are friends, and a long tree around it
    for i in range(2, extra + 1):
        for j in range(1, i):
            join(j, i)
    for i in range(extra + 1, n + 1):
        join(i, rng.randint(max(1, i - 3), i - 1))
elif kind == "ring":
    for i in range(1, n + 1):
        join(i, i % n + 1)
else:
    m = min(k * (n - 1) + 1 + extra, n * (n - 1) // 2)
    if 3 * m > n * (n - 1):
        E = [(i, j) for i in range(1, n + 1) for j in range(i + 1, n + 1)]
        rng.shuffle(E)
        E = E[:m]
    else:
        while len(E) < m:
            join(rng.randint(1, n), rng.randint(1, n))
if kind not in ("band",):
    p = perm(n)
    E = [(p[u - 1], p[v - 1]) for u, v in E]
    rng.shuffle(E)
print(n, len(E), k)
for u, v in E:
    if how == "one":
        w = 1
    elif how == "big":
        w = 10**6 - rng.randint(0, 9)
    elif how == "line":
        w = 1 if abs(u - v) == 1 else rng.randint(1, 10**6)
    elif how == "two":
        w = rng.choice([k, k + 1])
    else:
        w = rng.randint(1, 10**6)
    print(u, v, w)
